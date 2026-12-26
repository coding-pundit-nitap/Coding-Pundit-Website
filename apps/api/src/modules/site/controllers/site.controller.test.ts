import Fastify from 'fastify';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { siteSettingSchemas } from '@pundit/contracts';
import { ForbiddenError, UnauthenticatedError } from '@/lib/errors';
import { registerErrorHandler } from '@/plugins/error-handler.plugin';

import { siteController } from './site.controller';

const mocks = vi.hoisted(() => ({ mode: 'allowed' as 'allowed' | 'anonymous' | 'forbidden' }));

vi.mock('@/lib/auth/authorization', () => ({
  requirePermission: vi.fn(async () => {
    if (mocks.mode === 'anonymous') throw new UnauthenticatedError();
    if (mocks.mode === 'forbidden') throw new ForbiddenError();
    return { id: 'user-1' };
  }),
}));
vi.mock('../services/site.service', () => ({
  getSiteSettings: vi.fn(async () => ({
    projects: 0,
    film: {},
    social: {},
    contactEmail: 'codingclub@nitap.ac.in',
    contributorOfMonth: null,
  })),
  getSiteStats: vi.fn(async () => ({ members: 4, problemsSolved: 8, events: 2, projects: 0 })),
  updateSiteSetting: vi.fn(async (key: keyof typeof siteSettingSchemas, value: unknown) => ({
    key,
    value: siteSettingSchemas[key].parse(value),
  })),
}));

describe('site routes', () => {
  beforeEach(() => {
    mocks.mode = 'allowed';
  });

  async function build() {
    const instance = Fastify();
    registerErrorHandler(instance);
    await instance.register(siteController);
    return instance;
  }

  it('serves public stats and settings', async () => {
    const instance = await build();
    const stats = await instance.inject({ method: 'GET', url: '/stats' });
    const settings = await instance.inject({ method: 'GET', url: '/site-settings' });
    expect(stats.statusCode).toBe(200);
    expect(settings.statusCode).toBe(200);
    await instance.close();
  });

  it('rejects setting changes when logged out or without permission', async () => {
    const instance = await build();
    mocks.mode = 'anonymous';
    expect(
      (
        await instance.inject({
          method: 'PATCH',
          url: '/site-settings/projects',
          payload: { value: 2 },
        })
      ).statusCode,
    ).toBe(401);
    mocks.mode = 'forbidden';
    expect(
      (
        await instance.inject({
          method: 'PATCH',
          url: '/site-settings/projects',
          payload: { value: 2 },
        })
      ).statusCode,
    ).toBe(403);
    await instance.close();
  });

  it('rejects invalid setting input and accepts a valid update', async () => {
    const instance = await build();
    expect(
      (await instance.inject({ method: 'PATCH', url: '/site-settings/projects', payload: {} }))
        .statusCode,
    ).toBe(422);
    expect(
      (
        await instance.inject({
          method: 'PATCH',
          url: '/site-settings/projects',
          payload: { value: -1 },
        })
      ).statusCode,
    ).toBe(422);
    expect(
      (
        await instance.inject({
          method: 'PATCH',
          url: '/site-settings/projects',
          payload: { value: 5 },
        })
      ).statusCode,
    ).toBe(200);
    await instance.close();
  });
});
