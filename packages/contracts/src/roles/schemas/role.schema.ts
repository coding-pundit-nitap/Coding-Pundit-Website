import { z } from 'zod';

import { PERMISSIONS } from '../constants/permission.constants';

export const ROLE_SLUG_PATTERN = /^[a-z][a-z0-9-]*$/;

export const permissionSchema = z.enum(PERMISSIONS);

export const roleSchema = z.object({
  id: z.uuid(),
  slug: z.string().regex(ROLE_SLUG_PATTERN),
  name: z.string().min(2).max(64),
  description: z.string().max(280).nullable(),
  permissions: z.array(permissionSchema),
  isSystem: z.boolean(),
});

export const createRoleSchema = z.object({
  slug: z.string().regex(ROLE_SLUG_PATTERN).max(48),
  name: z.string().min(2).max(64),
  description: z.string().max(280).optional(),
  permissions: z.array(permissionSchema).default([]),
});

export const updateRoleSchema = createRoleSchema.partial().omit({ slug: true });

export const assignRolesSchema = z.object({
  roleIds: z.array(z.uuid()),
});
