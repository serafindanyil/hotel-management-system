import type { BonusView } from './bonus-view.js';

import { Injectable } from '@nestjs/common';

import { BonusAccountRepository } from '../domain/bonus-account-repository.js';

@Injectable()
export class BonusQueries {
  constructor(private readonly accounts: BonusAccountRepository) {}

  // The guest's balance and credited stays, newest credit first.
  async mine(actor: { userId: string }): Promise<BonusView> {
    const account = await this.accounts.findByGuest(actor.userId);
    return { balance: account.balance(), entries: account.entries };
  }
}
