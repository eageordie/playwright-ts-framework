import { test, expect } from '@fixtures/index';
import { ErrorBody, LoginResponse } from '@api/types';

// Public demo account of the API
const USERNAME = process.env.API_USERNAME ?? 'emilys';
const PASSWORD = process.env.API_PASSWORD ?? 'emilyspass';

test.describe('Auth API', () => {
  test('login returns tokens and the user @smoke', async ({ auth }) => {
    const res = await auth.login(USERNAME, PASSWORD);
    expect(res.status()).toBe(200);

    const body: LoginResponse = await res.json();
    expect(body.username).toBe(USERNAME);
    expect(body.accessToken).toMatch(/^[\w-]+\.[\w-]+\.[\w-]+$/); // JWT
    expect(body.refreshToken).toBeTruthy();
  });

  test('token gives access to the current user', async ({ auth }) => {
    const login: LoginResponse = await (await auth.login(USERNAME, PASSWORD)).json();
    auth.setToken(login.accessToken);

    const res = await auth.me();
    expect(res.status()).toBe(200);
    expect((await res.json()).id).toBe(login.id);
  });

  test('wrong password is rejected', async ({ auth }) => {
    const res = await auth.login(USERNAME, 'wrong-password');
    expect(res.status()).toBe(400);

    const body: ErrorBody = await res.json();
    expect(body.message).toBe('Invalid credentials');
  });

  test('current user requires a token', async ({ auth }) => {
    const res = await auth.me();
    expect(res.status()).toBe(401);
  });

  test('invalid token is rejected', async ({ auth }) => {
    auth.setToken('not-a-real-token');

    const res = await auth.me();
    expect(res.status()).toBe(401);
  });
});
