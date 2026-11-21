import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { EventEmitterModule } from '@nestjs/event-emitter';

import { BookingModule } from './modules/booking/index.js';
import { CatalogModule } from './modules/catalog/index.js';
import { AuthGuard, IdentityModule, RolesGuard } from './modules/identity/index.js';
import { LoyaltyModule } from './modules/loyalty/index.js';
import { ReportingModule } from './modules/reporting/index.js';

import { HealthModule } from './health/health.module.js';

import { ClockModule } from './infrastructure/clock/clock.module.js';
import { DomainErrorFilter } from './infrastructure/http/domain-error.filter.js';
import { PrismaModule } from './infrastructure/prisma/prisma.module.js';

import { validateEnvironment } from './config/validate-environment.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true, validate: validateEnvironment }),
    EventEmitterModule.forRoot(),
    PrismaModule,
    ClockModule,
    IdentityModule,
    CatalogModule,
    BookingModule,
    LoyaltyModule,
    ReportingModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_FILTER, useClass: DomainErrorFilter },
    // AuthGuard runs first, so RolesGuard reads the role it puts on the request.
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule {}
