import { z } from 'zod';

import { permissionSchema, roleSchema } from '../../roles/schemas/role.schema';
import { ACCOUNT_STATUS } from '../constants/account-status.constants';

export const accountStatusSchema = z.enum(ACCOUNT_STATUS);

export const currentUserSchema = z.object({
  id: z.uuid(),
  email: z.email(),
  fullName: z.string(),
  avatarUrl: z.url().nullable(),
  status: accountStatusSchema,
  isSuperAdmin: z.boolean(),
  roles: z.array(roleSchema),
  permissions: z.array(permissionSchema),
});

export const publicMemberSchema = z.object({
  id: z.uuid(),
  fullName: z.string(),
  avatarUrl: z.url().nullable(),
  title: z.string().nullable(),
});
