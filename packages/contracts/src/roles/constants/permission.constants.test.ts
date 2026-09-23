import { describe, expect, it } from 'vitest';

import { ESCALATION_PERMISSIONS_DENYLIST, PERMISSIONS } from './permission.constants';

const allPermissions = Object.values(PERMISSIONS);

describe('permission catalogue', () => {
  it('uses the <resource>:<action> naming convention', () => {
    for (const permission of allPermissions) {
      expect(permission).toMatch(/^[a-z]+:[a-z-]+$/);
    }
  });

  it('contains no duplicates', () => {
    expect(new Set(allPermissions).size).toBe(allPermissions.length);
  });

  it('contains no permission that would allow privilege escalation', () => {
    for (const permission of ESCALATION_PERMISSIONS_DENYLIST) {
      expect(allPermissions).not.toContain(permission);
    }
  });

  it('separates writing content from publishing it', () => {
    expect(PERMISSIONS.CONTENT_WRITE).not.toBe(PERMISSIONS.CONTENT_PUBLISH);
    expect(allPermissions).toContain(PERMISSIONS.CONTENT_WRITE);
    expect(allPermissions).toContain(PERMISSIONS.CONTENT_PUBLISH);
  });
});
