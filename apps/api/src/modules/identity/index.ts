export { IdentityModule } from './identity.module.js';
export { GrantManagerHandler } from './application/grant-manager.handler.js';
export { RevokeManagerHandler } from './application/revoke-manager.handler.js';
export type { RoleCommandInput, RoleCommandResult } from './application/manager-role-command.js';
export { AuthGuard } from './presentation/auth.guard.js';
export { RolesGuard } from './presentation/roles.guard.js';
export { AllowUnsynced, Public, Roles } from './presentation/decorators.js';
