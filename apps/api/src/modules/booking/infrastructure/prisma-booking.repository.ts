import type { Prisma } from '../../../generated/prisma/client.js';
import type { BookingUnitOfWork } from '../domain/booking-repository.js';
import type { BookingStatus, HistoryEntry } from '../domain/booking-status.js';

import { randomUUID } from 'node:crypto';

import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../infrastructure/prisma/prisma.service.js';

import { BookingNotFoundError } from '../application/booking-not-found-error.js';
import { Booking } from '../domain/booking.js';
import { BookingRepository } from '../domain/booking-repository.js';
import { InvalidBookingStateError } from '../domain/errors.js';
import { StayPeriod } from '../domain/stay-period.js';
import { mapDatabaseError } from './booking-database-error.js';

import { CalendarDate } from '../../../shared/calendar-date.js';
import { Money } from '../../../shared/money.js';

const TRANSACTION_WAIT_MS = 2_000;
const TRANSACTION_TIMEOUT_MS = 8_000;

type BookingRecord = Prisma.BookingGetPayload<{ include: { lines: true } }>;

const toBooking = (record: BookingRecord): Booking =>
  Booking.restore({
    id: record.id,
    guestId: record.guestId,
    roomId: record.roomId,
    stay: StayPeriod.restore(
      CalendarDate.fromDate(record.checkIn),
      CalendarDate.fromDate(record.checkOut),
    ),
    guests: record.guests,
    nightlyRate: Money.ofMinor(record.nightlyRateMinor),
    lines: record.lines.map((line) => ({
      serviceId: line.serviceId,
      unit: line.unit,
      unitPrice: Money.ofMinor(line.unitPriceMinor),
      amount: Money.ofMinor(line.amountMinor),
    })),
    total: Money.ofMinor(record.totalMinor),
    createdAt: record.createdAt,
    status: record.status,
    checkedOutAt: record.checkedOutAt,
  });

const toHistoryRow = (entry: HistoryEntry) => ({
  id: randomUUID(),
  action: entry.action,
  actorId: entry.actor.userId,
  actorRole: entry.actor.role,
  at: entry.at,
});

class PrismaBookingUnitOfWork implements BookingUnitOfWork {
  constructor(private readonly tx: Prisma.TransactionClient) {}

  async lockGuestAndCountPending(guestId: string): Promise<number> {
    await this.tx.$queryRaw`SELECT id FROM "User" WHERE id = ${guestId}::uuid FOR UPDATE`;
    return this.tx.booking.count({ where: { guestId, status: 'PENDING' } });
  }

  async insert(booking: Booking): Promise<void> {
    await this.tx.booking.create({
      data: {
        id: booking.id,
        guestId: booking.guestId,
        roomId: booking.roomId,
        checkIn: booking.stay.checkIn.toDate(),
        checkOut: booking.stay.checkOut.toDate(),
        guests: booking.guests,
        status: booking.status,
        nightlyRateMinor: booking.nightlyRate.amountMinor,
        totalMinor: booking.total.amountMinor,
        createdAt: booking.createdAt,
        lines: {
          create: booking.lines.map((line) => ({
            id: randomUUID(),
            serviceId: line.serviceId,
            unit: line.unit,
            unitPriceMinor: line.unitPrice.amountMinor,
            amountMinor: line.amount.amountMinor,
          })),
        },
        history: {
          create: booking.pullHistory().map(toHistoryRow),
        },
      },
    });
  }

  async update(booking: Booking, expectedStatus: BookingStatus): Promise<void> {
    const { count } = await this.tx.booking.updateMany({
      where: {
        id: booking.id,
        status: expectedStatus,
        checkOut: booking.expectedCheckOut.toDate(),
      },
      data: {
        status: booking.status,
        checkOut: booking.stay.checkOut.toDate(),
        totalMinor: booking.total.amountMinor,
        checkedOutAt: booking.checkedOutAt,
      },
    });
    if (count === 0) throw await this.refusalFor(booking.id);
    if (booking.stay.checkOut.isAfter(booking.expectedCheckOut)) await this.updateLineAmounts(booking);
    await this.tx.bookingHistory.createMany({
      data: booking.pullHistory().map((entry) => ({ ...toHistoryRow(entry), bookingId: booking.id })),
    });
  }

  private async updateLineAmounts(booking: Booking): Promise<void> {
    for (const line of booking.lines) {
      await this.tx.bookingServiceLine.updateMany({
        where: { bookingId: booking.id, serviceId: line.serviceId },
        data: { amountMinor: line.amount.amountMinor },
      });
    }
  }

  private async refusalFor(id: string): Promise<BookingNotFoundError | InvalidBookingStateError> {
    const stored = await this.tx.booking.findUnique({ where: { id }, select: { status: true } });
    return stored === null ? new BookingNotFoundError() : new InvalidBookingStateError(stored.status);
  }
}

@Injectable()
export class PrismaBookingRepository implements BookingRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<Booking | null> {
    const record = await this.prisma.booking.findUnique({ where: { id }, include: { lines: true } });
    return record === null ? null : toBooking(record);
  }

  async historyOf(bookingId: string): Promise<HistoryEntry[]> {
    const rows = await this.prisma.bookingHistory.findMany({
      where: { bookingId },
      orderBy: { at: 'asc' },
    });
    return rows.map((row) => ({
      action: row.action,
      actor: { userId: row.actorId, role: row.actorRole },
      at: row.at,
    }));
  }

  async findForGuest(guestId: string): Promise<Booking[]> {
    const records = await this.prisma.booking.findMany({
      where: { guestId },
      include: { lines: true },
      orderBy: [{ checkIn: 'desc' }, { createdAt: 'desc' }],
    });
    return records.map(toBooking);
  }

  async findPendingEndingAfter(date: CalendarDate): Promise<Booking[]> {
    const records = await this.prisma.booking.findMany({
      where: { status: 'PENDING', checkOut: { gt: date.toDate() } },
      include: { lines: true },
      orderBy: [{ checkIn: 'asc' }, { createdAt: 'asc' }],
    });
    return records.map(toBooking);
  }

  async findArrivals(date: CalendarDate): Promise<Booking[]> {
    const records = await this.prisma.booking.findMany({
      where: { status: 'CONFIRMED', checkIn: { lte: date.toDate() }, checkOut: { gt: date.toDate() } },
      include: { lines: true },
      orderBy: [{ checkIn: 'asc' }, { createdAt: 'asc' }],
    });
    return records.map(toBooking);
  }

  async findInHouse(date: CalendarDate): Promise<Booking[]> {
    const records = await this.prisma.booking.findMany({
      where: { status: 'CHECKED_IN', checkOut: { gt: date.toDate() } },
      include: { lines: true },
      orderBy: [{ checkOut: 'asc' }, { createdAt: 'asc' }],
    });
    return records.map(toBooking);
  }

  async findDepartures(date: CalendarDate): Promise<Booking[]> {
    const records = await this.prisma.booking.findMany({
      where: { status: 'CHECKED_IN', checkOut: { lte: date.toDate() } },
      include: { lines: true },
      orderBy: [{ checkOut: 'asc' }, { createdAt: 'asc' }],
    });
    return records.map(toBooking);
  }

  async transaction<T>(work: (uow: BookingUnitOfWork) => Promise<T>): Promise<T> {
    try {
      return await this.prisma.$transaction(
        async (tx) => {
          await tx.$executeRaw`SET LOCAL lock_timeout = '3s'`;
          return work(new PrismaBookingUnitOfWork(tx));
        },
        { maxWait: TRANSACTION_WAIT_MS, timeout: TRANSACTION_TIMEOUT_MS },
      );
    } catch (error) {
      throw mapDatabaseError(error);
    }
  }
}
