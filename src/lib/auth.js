import { cookies } from 'next/headers';

// Mock user credentials
export const MOCK_USER = {
  email: 'admin@example.com',
  password: 'admin123',
  name: 'Admin User'
};

export async function login(email, password) {
  if (email === MOCK_USER.email && password === MOCK_USER.password) {
    const cookieStore = await cookies();
    cookieStore.set('auth-token', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    });
    return { success: true, user: { email: MOCK_USER.email, name: MOCK_USER.name } };
  }
  return { success: false, error: 'Invalid credentials' };
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('auth-token');
}

export async function isAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token');
  return !!token;
}

export async function getUser() {
  const authenticated = await isAuthenticated();
  if (authenticated) {
    return { email: MOCK_USER.email, name: MOCK_USER.name };
  }
  return null;
}
