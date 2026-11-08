import type { Role } from '@/shared/types';

export const ACCOUNT_SUMMARY_COPY = {
  emailLabel: 'Email',
  roleLabel: 'Role',
  emailFallback: 'No email on this account',
} as const;

export const ROLE_LABELS = {
  GUEST: 'Guest',
  MANAGER: 'Manager',
} as const satisfies Record<Role, string>;
