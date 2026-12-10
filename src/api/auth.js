export class AuthApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'AuthApiError';
    this.status = status;
  }
}

async function request(path, { method = 'GET', body } = {}) {
  let response;
  try {
    response = await fetch(`/api/auth/${path}`, {
      method,
      credentials: 'include',
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new AuthApiError('Could not reach Dashora sign-in. Please try again in a moment.');
    }
    throw error;
  }

  if (response.status === 204) return null;

  let payload;
  try {
    payload = await response.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new AuthApiError('Dashora sign-in returned an unreadable response.', response.status);
    }
    throw error;
  }

  if (!response.ok) {
    throw new AuthApiError(payload.error || 'We could not complete that request.', response.status);
  }
  return payload;
}

export async function getCurrentUser() {
  const result = await request('me');
  return result.user;
}

export async function registerAccount(details) {
  const result = await request('register', { method: 'POST', body: details });
  return result.user;
}

export async function signIn(email, password) {
  const result = await request('login', { method: 'POST', body: { email, password } });
  return result.user;
}

export function signOut() {
  return request('logout', { method: 'POST' });
}

export async function saveProfile(profile) {
  const result = await request('profile', { method: 'PATCH', body: profile });
  return result.user;
}
