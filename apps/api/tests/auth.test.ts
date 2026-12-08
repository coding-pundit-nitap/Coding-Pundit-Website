import { randomUUID } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { prisma } from '@pundit/db';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { buildApp } from '@/app';

describe('Authentication API', () => {
  let app: FastifyInstance;

  const password = 'StrongPassword123';
  const testEmails: string[] = [];

  function newEmail(): string {
    const email = `auth-test-${randomUUID()}@nitap.ac.in`;
    testEmails.push(email);
    return email;
  }

  async function register(email = newEmail()) {
    return app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password,
        fullName: 'Auth Test User',
      },
    });
  }

  async function activateUser(email: string): Promise<void> {
    await prisma.user.update({
      where: { email },
      data: { status: 'ACTIVE' },
    });
  }

  function getCookiePair(
    response: Awaited<ReturnType<FastifyInstance['inject']>>,
    name: string,
  ): string {
    const header = response.headers['set-cookie'];
    const cookies = Array.isArray(header) ? header : typeof header === 'string' ? [header] : [];

    const cookie = cookies.find((value) => value.startsWith(`${name}=`));

    if (!cookie) {
      throw new Error(`${name} cookie was not returned`);
    }

    const separatorIndex = cookie.indexOf(';');
    return separatorIndex === -1 ? cookie : cookie.slice(0, separatorIndex);
  }

  beforeAll(async () => {
    app = await buildApp();
  });

  afterEach(async () => {
    if (testEmails.length > 0) {
      await prisma.user.deleteMany({
        where: { email: { in: testEmails } },
      });
      testEmails.length = 0;
    }
  });

  afterAll(async () => {
    await app.close();
  });

  it('registers a new account with PENDING status', async () => {
    const email = newEmail();
    const response = await register(email);

    expect(response.statusCode).toBe(201);
    expect(response.json().data).toMatchObject({
      email,
      fullName: 'Auth Test User',
      status: 'PENDING',
    });
    expect(response.json().data).not.toHaveProperty('passwordHash');
  });

  it('rejects duplicate email registration', async () => {
    const email = newEmail();

    expect((await register(email)).statusCode).toBe(201);

    const duplicate = await register(email);

    expect(duplicate.statusCode).toBe(409);
    expect(duplicate.json().error.code).toBe('CONFLICT');
  });

  it('blocks login until an account is approved', async () => {
    const email = newEmail();
    await register(email);

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email, password },
    });

    expect(response.statusCode).toBe(403);
    expect(response.json().error.message).toContain('approval');
  });

  it('logs in an active user and sets authentication cookies', async () => {
    const email = newEmail();
    await register(email);
    await activateUser(email);

    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email, password },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data).toMatchObject({
      email,
      status: 'ACTIVE',
    });
    expect(getCookiePair(response, 'pundit_access')).toContain('pundit_access=');
    expect(getCookiePair(response, 'pundit_refresh')).toContain('pundit_refresh=');
  });

  it('returns the current active user from a valid access token', async () => {
    const email = newEmail();
    await register(email);
    await activateUser(email);

    const login = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email, password },
    });

    const accessCookie = getCookiePair(login, 'pundit_access');

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/auth/me',
      headers: { cookie: accessCookie },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data).toMatchObject({
      email,
      status: 'ACTIVE',
    });
    expect(response.json().data).not.toHaveProperty('passwordHash');
  });

  it('rejects /auth/me when the access token is missing', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/auth/me',
    });

    expect(response.statusCode).toBe(401);
  });

  it('rejects /auth/me with an invalid access token', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/auth/me',
      headers: { cookie: 'pundit_access=invalid-token' },
    });

    expect(response.statusCode).toBe(401);
  });

  it('blocks /auth/me when the account is no longer active', async () => {
    const email = newEmail();
    await register(email);
    await activateUser(email);

    const login = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email, password },
    });

    const accessCookie = getCookiePair(login, 'pundit_access');

    await prisma.user.update({
      where: { email },
      data: { status: 'PENDING' },
    });

    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/auth/me',
      headers: { cookie: accessCookie },
    });

    expect(response.statusCode).toBe(403);
  });

  it('rotates refresh tokens and rejects the previous token', async () => {
    const email = newEmail();
    await register(email);
    await activateUser(email);

    const login = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email, password },
    });

    const oldRefreshCookie = getCookiePair(login, 'pundit_refresh');

    const refresh = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/refresh',
      headers: { cookie: oldRefreshCookie },
    });

    expect(refresh.statusCode).toBe(200);

    const newRefreshCookie = getCookiePair(refresh, 'pundit_refresh');
    expect(newRefreshCookie).not.toBe(oldRefreshCookie);

    const reused = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/refresh',
      headers: { cookie: oldRefreshCookie },
    });

    expect(reused.statusCode).toBe(401);
  });

  it('logs out and invalidates the refresh token', async () => {
    const email = newEmail();
    await register(email);
    await activateUser(email);

    const login = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email, password },
    });

    const refreshCookie = getCookiePair(login, 'pundit_refresh');

    const logout = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/logout',
      headers: { cookie: refreshCookie },
    });

    expect(logout.statusCode).toBe(200);
    expect(logout.json().data.success).toBe(true);

    const refresh = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/refresh',
      headers: { cookie: refreshCookie },
    });

    expect(refresh.statusCode).toBe(401);
  });
});
