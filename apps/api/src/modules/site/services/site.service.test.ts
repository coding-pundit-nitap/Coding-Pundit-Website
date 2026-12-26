import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ZodError } from 'zod';

import {
  countSiteStats,
  findSiteSettings,
  upsertSiteSetting,
} from '../repositories/site.repository';
import { getSiteSettings, getSiteStats, updateSiteSetting } from './site.service';

vi.mock('../repositories/site.repository', () => ({
  countSiteStats: vi.fn(),
  findSiteSettings: vi.fn(),
  upsertSiteSetting: vi.fn(),
  withSiteTransaction: vi.fn(async (callback: (tx: object) => Promise<unknown>) => callback({})),
}));
vi.mock('@/modules/audit/services/audit.service', () => ({ createAuditLog: vi.fn() }));

describe('site service', () => {
  beforeEach(() => vi.clearAllMocks());

  it('returns configured defaults for public site settings', async () => {
    vi.mocked(findSiteSettings).mockResolvedValue([]);
    const settings = await getSiteSettings();
    expect(settings.contactEmail).toBe('codingclub@nitap.ac.in');
    expect(settings.projects).toBe(0);
  });

  it('returns real counts and project count for the home strip', async () => {
    vi.mocked(countSiteStats).mockResolvedValue({ members: 20, problemsSolved: 81, events: 4 });
    vi.mocked(findSiteSettings).mockResolvedValue([{ key: 'projects', value: 7 }]);
    await expect(getSiteStats()).resolves.toEqual({
      members: 20,
      problemsSolved: 81,
      events: 4,
      projects: 7,
    });
  });

  it('refuses invalid setting values before writing', async () => {
    await expect(updateSiteSetting('projects', -1, 'user-1')).rejects.toBeInstanceOf(ZodError);
    expect(upsertSiteSetting).not.toHaveBeenCalled();
  });
});
