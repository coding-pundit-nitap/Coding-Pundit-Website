export const PERMISSIONS = {
  CONTENT_READ: 'content:read',
  CONTENT_WRITE: 'content:write',
  CONTENT_PUBLISH: 'content:publish',
  CONTENT_DELETE: 'content:delete',
  MEDIA_UPLOAD: 'media:upload',
  MEDIA_DELETE: 'media:delete',
  MEMBERS_READ: 'members:read',
  AUDIT_READ: 'audit:read',
} as const;

export const SUPER_ADMIN_ONLY_ACTIONS = [
  'approve or reject a member account',
  'suspend or reactivate an account',
  'create, edit, or delete a role',
  'change which permissions a role grants',
  'assign or revoke a role for a user',
  'grant or remove Super Admin',
] as const;

export const ESCALATION_PERMISSIONS_DENYLIST = [
  'roles:assign',
  'roles:create',
  'roles:write',
  'roles:delete',
  'members:approve',
  'members:suspend',
  'users:promote',
] as const;
