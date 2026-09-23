import type { PERMISSIONS } from '../constants/permission.constants';

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export interface Role {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  permissions: Permission[];
  isSystem: boolean;
}
