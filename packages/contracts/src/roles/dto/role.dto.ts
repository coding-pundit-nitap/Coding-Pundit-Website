import type { z } from 'zod';

import type { assignRolesSchema, createRoleSchema, updateRoleSchema } from '../schemas/role.schema';

export type CreateRoleDto = z.infer<typeof createRoleSchema>;
export type UpdateRoleDto = z.infer<typeof updateRoleSchema>;
export type AssignRolesDto = z.infer<typeof assignRolesSchema>;
