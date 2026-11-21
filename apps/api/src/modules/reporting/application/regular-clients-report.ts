import type { RegularClientRow } from './report-queries.js';
import type { RegularClient } from './report-results.js';

import { Injectable } from '@nestjs/common';

import { ReportGenerator } from './report-generator.js';

import { Money } from '../../../shared/money.js';

const REGULAR_CLIENT_MIN_STAYS = 3;

const toRegularClient = (row: RegularClientRow): RegularClient => ({
  guestId: row.guestId,
  name: row.displayName?.trim() ? row.displayName : (row.email ?? ''),
  email: row.email,
  stays: row.stays,
  nights: row.nights,
  totalSpent: Money.ofMinor(row.totalMinor),
  bonusPoints: row.bonusPoints,
  lastStayDate: row.lastStay,
});

// The registered guests with at least three checked-out stays, in the order the query returns them: most stays,
// then highest spending.
@Injectable()
export class RegularClientsReport extends ReportGenerator<void, RegularClientRow[], RegularClient[]> {
  protected fetch(): Promise<RegularClientRow[]> {
    return this.queries.regularClients(REGULAR_CLIENT_MIN_STAYS, this.clock.timeZone);
  }

  protected aggregate(rows: RegularClientRow[]): RegularClient[] {
    return rows.map(toRegularClient);
  }
}
