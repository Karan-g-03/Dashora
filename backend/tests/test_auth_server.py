import json
import sqlite3
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from http.cookiejar import CookieJar
from pathlib import Path

from backend.auth_server import create_server


class AuthApiTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        database_path = Path(self.temp_dir.name) / "auth.sqlite3"
        self.server = create_server("127.0.0.1", 0, database_path)
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()
        self.base_url = f"http://127.0.0.1:{self.server.server_port}"
        self.cookie_jar = CookieJar()
        self.client = urllib.request.build_opener(
            urllib.request.HTTPCookieProcessor(self.cookie_jar)
        )
        self.database_path = database_path

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join(timeout=3)
        self.temp_dir.cleanup()

    def request(self, method, path, payload=None, client=None):
        data = None if payload is None else json.dumps(payload).encode("utf-8")
        request = urllib.request.Request(
            f"{self.base_url}{path}",
            data=data,
            method=method,
            headers={"Content-Type": "application/json"} if data is not None else {},
        )
        try:
            response = (client or self.client).open(request, timeout=5)
        except urllib.error.HTTPError as error:
            response = error
        with response:
            body = response.read()
            return response.status, json.loads(body) if body else None, response.headers

    def register(self):
        return self.request(
            "POST",
            "/api/auth/register",
            {
                "name": "Aanya Sharma",
                "email": "Aanya@example.com",
                "password": "FreshStart9",
            },
        )

    def test_registration_hashes_password_and_sets_http_only_session(self):
        status, payload, headers = self.register()

        self.assertEqual(status, 201)
        self.assertEqual(payload["user"]["email"], "aanya@example.com")
        self.assertNotIn("password", payload["user"])
        self.assertIn("HttpOnly", headers["Set-Cookie"])
        self.assertIn("SameSite=Lax", headers["Set-Cookie"])

        with sqlite3.connect(self.database_path) as connection:
            salt, password_hash = connection.execute(
                "SELECT password_salt, password_hash FROM users"
            ).fetchone()
        self.assertEqual(len(salt), 16)
        self.assertNotEqual(password_hash, b"FreshStart9")

        status, current, _ = self.request("GET", "/api/auth/me")
        self.assertEqual(status, 200)
        self.assertEqual(current["user"]["id"], payload["user"]["id"])

    def test_login_profile_update_and_logout(self):
        self.register()
        status, login, _ = self.request(
            "POST",
            "/api/auth/login",
            {"email": "AANYA@example.com", "password": "FreshStart9"},
        )
        self.assertEqual(status, 200)
        self.assertEqual(login["user"]["name"], "Aanya Sharma")

        status, updated, _ = self.request(
            "PATCH",
            "/api/auth/profile",
            {
                "name": "Aanya S.",
                "phone": "+91 98765 43210",
                "address": "12 Indiranagar, Bengaluru",
            },
        )
        self.assertEqual(status, 200)
        self.assertEqual(updated["user"]["phone"], "+91 98765 43210")

        status, _, _ = self.request("POST", "/api/auth/logout")
        self.assertEqual(status, 204)
        status, current, _ = self.request("GET", "/api/auth/me")
        self.assertEqual(status, 200)
        self.assertIsNone(current["user"])

    def test_duplicate_registration_and_invalid_password_are_rejected(self):
        self.register()
        status, payload, _ = self.request(
            "POST",
            "/api/auth/register",
            {
                "name": "Another Customer",
                "email": "aanya@EXAMPLE.com",
                "password": "FreshStart9",
            },
        )
        self.assertEqual(status, 409)
        self.assertIn("already exists", payload["error"])

        status, payload, _ = self.request(
            "POST",
            "/api/auth/register",
            {
                "name": "New Customer",
                "email": "new@example.com",
                "password": "short",
            },
        )
        self.assertEqual(status, 400)
        self.assertIn("password", payload["error"].lower())

    def test_invalid_sign_in_does_not_disclose_whether_email_exists(self):
        self.register()
        known_status, known_payload, _ = self.request(
            "POST",
            "/api/auth/login",
            {"email": "aanya@example.com", "password": "WrongPassword9"},
        )
        unknown_status, unknown_payload, _ = self.request(
            "POST",
            "/api/auth/login",
            {"email": "nobody@example.com", "password": "WrongPassword9"},
        )

        self.assertEqual(known_status, 401)
        self.assertEqual(unknown_status, 401)
        self.assertEqual(known_payload["error"], unknown_payload["error"])

    def test_profile_requires_session_and_rejects_invalid_phone(self):
        anonymous_client = urllib.request.build_opener()
        status, _, _ = self.request(
            "PATCH",
            "/api/auth/profile",
            {"name": "Aanya", "phone": "", "address": ""},
            client=anonymous_client,
        )
        self.assertEqual(status, 401)

        self.register()
        status, payload, _ = self.request(
            "PATCH",
            "/api/auth/profile",
            {"name": "Aanya Sharma", "phone": "not-a-number", "address": ""},
        )
        self.assertEqual(status, 400)
        self.assertIn("phone", payload["error"].lower())


if __name__ == "__main__":
    unittest.main()
