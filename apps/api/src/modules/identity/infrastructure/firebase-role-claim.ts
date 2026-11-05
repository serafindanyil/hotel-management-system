import type { Role } from '../domain/role.js';

import { MANAGER_CLAIM } from '../domain/role.js';

export const ROLE_CLAIM = 'role';

// Firebase replaces every custom claim on write, so the claims of other keys are kept and only the role claim changes.
export const withRoleClaim = (
  current: Record<string, unknown> | undefined,
  role: Role,
): Record<string, unknown> => {
  const claims = { ...current };
  delete claims[ROLE_CLAIM];
  return role === 'MANAGER' ? { ...claims, [ROLE_CLAIM]: MANAGER_CLAIM } : claims;
};
