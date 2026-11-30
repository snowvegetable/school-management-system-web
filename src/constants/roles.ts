export const Roles = {
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
} as const;

export type Role = (typeof Roles)[keyof typeof Roles];

export const ROLE_LEVEL: Record<Role, number> = {
  [Roles.ADMIN]: 1,
  [Roles.TEACHER]: 2,
  [Roles.STUDENT]: 3,
};

export const getRoleLevel = (role: Role): number => ROLE_LEVEL[role];
