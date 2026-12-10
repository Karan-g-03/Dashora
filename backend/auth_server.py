import hashlib
import hmac
import json
import logging
import os
import re
import secrets
import sqlite3
import time
from contextlib import closing
from http.cookies import CookieError, SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parent
DEFAULT_DATABASE = ROOT / "data" / "dashora.sqlite3"
SESSION_COOKIE = "dashora_session"
SESSION_TTL_SECONDS = 14 * 24 * 60 * 60
PASSWORD_ITERATIONS = 310_000
MAX_REQUEST_BYTES = 16_384
EMAIL_PATTERN = re.compile(r"^[^@\s]{1,64}@[^@\s]{1,190}\.[^@\s]{2,}$")
PHONE_PATTERN = re.compile(r"^[+0-9()\-\s]{7,24}$")
LOGGER = logging.getLogger("dashora.auth")


class RequestError(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status


def hash_password(password, salt):
    return hashlib.pbkdf2_hmac(
        "sha256", password.encode("utf-8"), salt, PASSWORD_ITERATIONS
    )


DUMMY_SALT = bytes(16)
DUMMY_PASSWORD_HASH = hash_password("dashora-invalid-account", DUMMY_SALT)


def connect_database(database_path):
    connection = sqlite3.connect(database_path, timeout=10)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def initialize_database(database_path):
    database_path = Path(database_path)
    database_path.parent.mkdir(parents=True, exist_ok=True)
    with closing(connect_database(database_path)) as connection:
        connection.execute("PRAGMA journal_mode = WAL")
        connection.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE COLLATE NOCASE,
                password_salt BLOB NOT NULL,
                password_hash BLOB NOT NULL,
                phone TEXT NOT NULL DEFAULT '',
                address TEXT NOT NULL DEFAULT '',
                created_at INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS sessions (
                token_hash TEXT PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                expires_at INTEGER NOT NULL
            );
            CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires_at);
            """
        )
        connection.commit()


def clean_name(value):
    if not isinstance(value, str):
        raise RequestError(400, "Enter your full name.")
    name = value.strip()
    if len(name) < 2 or len(name) > 60:
        raise RequestError(400, "Your name must be between 2 and 60 characters.")
    return name


def clean_email(value):
    if not isinstance(value, str):
        raise RequestError(400, "Enter a valid email address.")
    email = value.strip().lower()
    if len(email) > 254 or not EMAIL_PATTERN.fullmatch(email):
        raise RequestError(400, "Enter a valid email address.")
    return email


def clean_password(value):
    if not isinstance(value, str) or not 8 <= len(value) <= 128:
        raise RequestError(400, "Use a password between 8 and 128 characters.")
    if not any(char.islower() for char in value):
        raise RequestError(400, "Include at least one lowercase letter in your password.")
    if not any(char.isupper() for char in value):
        raise RequestError(400, "Include at least one uppercase letter in your password.")
    if not any(char.isdigit() for char in value):
        raise RequestError(400, "Include at least one number in your password.")
    return value


def clean_phone(value):
    if value is None:
        return ""
    if not isinstance(value, str):
        raise RequestError(400, "Enter a valid phone number.")
    phone = value.strip()
    digits = sum(char.isdigit() for char in phone)
    if phone and (not PHONE_PATTERN.fullmatch(phone) or not 7 <= digits <= 15):
        raise RequestError(400, "Enter a valid phone number.")
    return phone


def clean_address(value):
    if value is None:
        return ""
    if not isinstance(value, str):
        raise RequestError(400, "Enter a valid delivery address.")
    address = value.strip()
    if len(address) > 240:
        raise RequestError(400, "Your address must be 240 characters or fewer.")
    return address


def public_user(row):
    return {
        "id": row["id"],
        "name": row["name"],
        "email": row["email"],
        "phone": row["phone"],
        "address": row["address"],
    }


class AuthHandler(BaseHTTPRequestHandler):
    database_path = DEFAULT_DATABASE
    server_version = "DashoraAuth/1"

    def do_GET(self):
        if urlsplit(self.path).path != "/api/auth/me":
            self._send_json(404, {"error": "Not found."})
            return
        self._run(self._get_current_user)

    def do_POST(self):
        path = urlsplit(self.path).path
        routes = {
            "/api/auth/register": self._register,
            "/api/auth/login": self._login,
            "/api/auth/logout": self._logout,
        }
        handler = routes.get(path)
        if handler is None:
            self._send_json(404, {"error": "Not found."})
            return
        self._run(handler)

    def do_PATCH(self):
        if urlsplit(self.path).path != "/api/auth/profile":
            self._send_json(404, {"error": "Not found."})
            return
        self._run(self._update_profile)

    def _run(self, handler):
        try:
            handler()
        except RequestError as error:
            self._send_json(error.status, {"error": str(error)})
        except sqlite3.Error:
            LOGGER.exception("Authentication database operation failed")
            self._send_json(500, {"error": "We couldn't complete that request. Please try again."})

    def _read_json(self):
        if self.headers.get_content_type() != "application/json":
            raise RequestError(415, "Send this request as JSON.")
        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError as error:
            raise RequestError(400, "The request body is invalid.") from error
        if content_length <= 0:
            raise RequestError(400, "A request body is required.")
        if content_length > MAX_REQUEST_BYTES:
            raise RequestError(413, "The request body is too large.")
        try:
            payload = json.loads(self.rfile.read(content_length))
        except (json.JSONDecodeError, UnicodeDecodeError) as error:
            raise RequestError(400, "The request body must contain valid JSON.") from error
        if not isinstance(payload, dict):
            raise RequestError(400, "The request body must be a JSON object.")
        return payload

    def _send_json(self, status, payload, cookie=None):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        if cookie:
            self.send_header("Set-Cookie", cookie)
        self.end_headers()
        self.wfile.write(body)

    def _send_empty(self, status, cookie=None):
        self.send_response(status)
        self.send_header("Cache-Control", "no-store")
        if cookie:
            self.send_header("Set-Cookie", cookie)
        self.end_headers()

    def _session_cookie(self, token, max_age=SESSION_TTL_SECONDS):
        value = f"{SESSION_COOKIE}={token}; Path=/; Max-Age={max_age}; HttpOnly; SameSite=Lax"
        if os.environ.get("DASHORA_COOKIE_SECURE") == "1":
            value += "; Secure"
        return value

    def _session_token(self):
        cookie = SimpleCookie()
        try:
            cookie.load(self.headers.get("Cookie", ""))
        except CookieError:
            return None
        morsel = cookie.get(SESSION_COOKIE)
        return morsel.value if morsel else None

    def _current_user(self):
        token = self._session_token()
        if not token:
            return None
        token_hash = hashlib.sha256(token.encode("utf-8")).hexdigest()
        now = int(time.time())
        with closing(connect_database(self.database_path)) as connection:
            row = connection.execute(
                """
                SELECT users.id, users.name, users.email, users.phone, users.address
                FROM sessions
                JOIN users ON users.id = sessions.user_id
                WHERE sessions.token_hash = ? AND sessions.expires_at > ?
                """,
                (token_hash, now),
            ).fetchone()
            connection.execute("DELETE FROM sessions WHERE expires_at <= ?", (now,))
            connection.commit()
        return public_user(row) if row else None

    def _new_session(self, user_id):
        token = secrets.token_urlsafe(32)
        token_hash = hashlib.sha256(token.encode("utf-8")).hexdigest()
        now = int(time.time())
        with closing(connect_database(self.database_path)) as connection:
            connection.execute("DELETE FROM sessions WHERE expires_at <= ?", (now,))
            connection.execute(
                "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)",
                (token_hash, user_id, now + SESSION_TTL_SECONDS),
            )
            connection.commit()
        return self._session_cookie(token)

    def _get_current_user(self):
        user = self._current_user()
        if user is None:
            self._send_json(
                200,
                {"user": None},
                cookie=self._session_cookie("", max_age=0),
            )
            return
        self._send_json(200, {"user": user})

    def _register(self):
        payload = self._read_json()
        name = clean_name(payload.get("name"))
        email = clean_email(payload.get("email"))
        password = clean_password(payload.get("password"))
        salt = secrets.token_bytes(16)
        password_hash = hash_password(password, salt)
        try:
            with closing(connect_database(self.database_path)) as connection:
                cursor = connection.execute(
                    """
                    INSERT INTO users (name, email, password_salt, password_hash, created_at)
                    VALUES (?, ?, ?, ?, ?)
                    """,
                    (name, email, salt, password_hash, int(time.time())),
                )
                user_id = cursor.lastrowid
                row = connection.execute(
                    "SELECT id, name, email, phone, address FROM users WHERE id = ?",
                    (user_id,),
                ).fetchone()
                connection.commit()
        except sqlite3.IntegrityError:
            self._send_json(409, {"error": "An account with this email already exists."})
            return
        self._send_json(201, {"user": public_user(row)}, cookie=self._new_session(user_id))

    def _login(self):
        payload = self._read_json()
        email = clean_email(payload.get("email"))
        password = payload.get("password")
        if not isinstance(password, str) or not password or len(password) > 128:
            raise RequestError(400, "Enter your email and password.")
        with closing(connect_database(self.database_path)) as connection:
            row = connection.execute(
                "SELECT id, name, email, phone, address, password_salt, password_hash FROM users WHERE email = ?",
                (email,),
            ).fetchone()
        salt = row["password_salt"] if row else DUMMY_SALT
        stored_hash = row["password_hash"] if row else DUMMY_PASSWORD_HASH
        submitted_hash = hash_password(password, salt)
        if row is None or not hmac.compare_digest(stored_hash, submitted_hash):
            self._send_json(401, {"error": "Email or password is incorrect."})
            return
        self._send_json(200, {"user": public_user(row)}, cookie=self._new_session(row["id"]))

    def _logout(self):
        token = self._session_token()
        if token:
            token_hash = hashlib.sha256(token.encode("utf-8")).hexdigest()
            with closing(connect_database(self.database_path)) as connection:
                connection.execute("DELETE FROM sessions WHERE token_hash = ?", (token_hash,))
                connection.commit()
        self._send_empty(204, cookie=self._session_cookie("", max_age=0))

    def _update_profile(self):
        user = self._current_user()
        if user is None:
            self._send_json(401, {"error": "Sign in to continue."})
            return
        payload = self._read_json()
        if set(payload) != {"name", "phone", "address"}:
            raise RequestError(400, "Update your name, phone number, and delivery address.")
        name = clean_name(payload["name"])
        phone = clean_phone(payload["phone"])
        address = clean_address(payload["address"])
        with closing(connect_database(self.database_path)) as connection:
            connection.execute(
                "UPDATE users SET name = ?, phone = ?, address = ? WHERE id = ?",
                (name, phone, address, user["id"]),
            )
            row = connection.execute(
                "SELECT id, name, email, phone, address FROM users WHERE id = ?",
                (user["id"],),
            ).fetchone()
            connection.commit()
        self._send_json(200, {"user": public_user(row)})

    def log_message(self, format_string, *args):
        LOGGER.info("%s - %s", self.address_string(), format_string % args)


def create_server(host="127.0.0.1", port=8000, database_path=DEFAULT_DATABASE):
    database_path = Path(database_path)
    initialize_database(database_path)
    handler = type(
        "ConfiguredAuthHandler",
        (AuthHandler,),
        {"database_path": database_path},
    )
    server = ThreadingHTTPServer((host, port), handler)
    server.daemon_threads = True
    return server


def main():
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    host = os.environ.get("DASHORA_AUTH_HOST", "127.0.0.1")
    port = int(os.environ.get("DASHORA_AUTH_PORT", "8000"))
    database_path = Path(os.environ.get("DASHORA_DB_PATH", DEFAULT_DATABASE))
    server = create_server(host, port, database_path)
    LOGGER.info("DASHORA authentication API listening on http://%s:%s", host, port)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        LOGGER.info("Stopping DASHORA authentication API")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
