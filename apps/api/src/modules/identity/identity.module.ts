import { Module } from '@nestjs/common';

import { AuthenticateCallerHandler } from './application/authenticate-caller.handler.js';
import { GrantManagerHandler } from './application/grant-manager.handler.js';
import { GuestDirectory } from './application/guest-directory.js';
import { ManagerRoleCommand } from './application/manager-role-command.js';
import { RevokeManagerHandler } from './application/revoke-manager.handler.js';
import { SyncUserHandler } from './application/sync-user.handler.js';
import { IdentityDirectory } from './domain/identity-directory.js';
import { RoleChangeLog } from './domain/role-change-log.js';
import { TokenVerifier } from './domain/token-verifier.js';
import { UserRepository } from './domain/user-repository.js';
import { firebaseAdminProvider } from './infrastructure/firebase-admin.provider.js';
import { FirebaseIdentityDirectory } from './infrastructure/firebase-identity-directory.js';
import { FirebaseTokenVerifier } from './infrastructure/firebase-token-verifier.js';
import { PrismaRoleChangeLog } from './infrastructure/prisma-role-change-log.js';
import { PrismaUserRepository } from './infrastructure/prisma-user.repository.js';
import { AdminPingController } from './presentation/admin-ping.controller.js';
import { MeController } from './presentation/me.controller.js';

@Module({
  controllers: [MeController, AdminPingController],
  providers: [
    firebaseAdminProvider,
    { provide: TokenVerifier, useClass: FirebaseTokenVerifier },
    { provide: UserRepository, useClass: PrismaUserRepository },
    { provide: IdentityDirectory, useClass: FirebaseIdentityDirectory },
    { provide: RoleChangeLog, useClass: PrismaRoleChangeLog },
    SyncUserHandler,
    GuestDirectory,
    AuthenticateCallerHandler,
    ManagerRoleCommand,
    GrantManagerHandler,
    RevokeManagerHandler,
  ],
  exports: [AuthenticateCallerHandler, GuestDirectory],
})
export class IdentityModule {}
