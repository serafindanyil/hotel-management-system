export { IdentityModule } from './identity.module.js';
export { GrantManagerHandler } from './application/grant-manager.handler.js';
export { GuestDirectory } from './application/guest-directory.js';
export { RevokeManagerHandler } from './application/revoke-manager.handler.js';
export type { RoleCommandInput, RoleCommandResult } from './application/manager-role-command.js';
export { AuthGuard } from './presentation/auth.guard.js';
export { RolesGuard } from './presentation/roles.guard.js';
export type { CallerIdentity } from './domain/verified-identity.js';
export { AllowUnsynced, CurrentIdentity, ManagerOnly, Public, Roles } from './presentation/decorators.js';
