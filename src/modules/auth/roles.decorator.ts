import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';
export type RolTipo = 'ADMIN' | 'CONDUCTOR';

export const Roles = (...roles: RolTipo[]) => SetMetadata(ROLES_KEY, roles);
