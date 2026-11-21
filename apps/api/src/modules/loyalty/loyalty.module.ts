import { Module } from '@nestjs/common';

import { CatalogModule } from '../catalog/index.js';

import { BonusOnCheckOut } from './application/bonus-on-check-out.js';
import { BonusQueries } from './application/bonus-queries.js';
import { BonusAccountRepository } from './domain/bonus-account-repository.js';
import { PrismaBonusAccountRepository } from './infrastructure/prisma-bonus-account.repository.js';
import { BonusController } from './presentation/bonus.controller.js';

@Module({
  imports: [CatalogModule],
  controllers: [BonusController],
  providers: [
    BonusOnCheckOut,
    BonusQueries,
    { provide: BonusAccountRepository, useClass: PrismaBonusAccountRepository },
  ],
})
export class LoyaltyModule {}
