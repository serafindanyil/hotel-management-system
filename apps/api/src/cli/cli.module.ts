import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { IdentityModule } from '../modules/identity/index.js';

import { PrismaModule } from '../infrastructure/prisma/prisma.module.js';

import { validateEnvironment } from '../config/validate-environment.js';

// Boots the identity context and the database for the role commands. Nothing listens on a port in this context.
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true, validate: validateEnvironment }),
    PrismaModule,
    IdentityModule,
  ],
})
export class CliModule {}
