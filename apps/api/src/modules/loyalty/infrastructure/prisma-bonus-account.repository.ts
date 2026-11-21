import { randomUUID } from 'node:crypto';

import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../infrastructure/prisma/prisma.service.js';

import { BonusAccount } from '../domain/bonus-account.js';
import { BonusAccountRepository } from '../domain/bonus-account-repository.js';
import { BonusEntry } from '../domain/bonus-entry.js';

import { CalendarDate } from '../../../shared/calendar-date.js';

@Injectable()
export class PrismaBonusAccountRepository extends BonusAccountRepository {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async findByGuest(guestId: string): Promise<BonusAccount> {
    const rows = await this.prisma.bonusEntry.findMany({
      where: { guestId },
      orderBy: { creditedAt: 'desc' },
    });
    return BonusAccount.restore(
      rows.map(
        (row) =>
          new BonusEntry(
            row.bookingId,
            CalendarDate.fromDate(row.checkIn),
            CalendarDate.fromDate(row.checkOut),
            row.points,
            row.creditedAt,
          ),
      ),
    );
  }

  // The unique key on the booking decides a race: the loser inserts nothing.
  async addEntry(guestId: string, entry: BonusEntry): Promise<boolean> {
    const { count } = await this.prisma.bonusEntry.createMany({
      data: [
        {
          id: randomUUID(),
          guestId,
          bookingId: entry.bookingId,
          checkIn: entry.checkIn.toDate(),
          checkOut: entry.checkOut.toDate(),
          points: entry.points,
          creditedAt: entry.creditedAt,
        },
      ],
      skipDuplicates: true,
    });
    return count === 1;
  }
}
