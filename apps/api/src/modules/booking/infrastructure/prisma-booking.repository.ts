import type { Prisma } from '../../../generated/prisma/client.js';
import type { Booking } from '../domain/booking.js';
import type { BookingUnitOfWork } from '../domain/booking-repository.js';

import { randomUUID } from 'node:crypto';

import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../infrastructure/prisma/prisma.service.js';

import { BookingRepository } from '../domain/booking-repository.js';
import { mapDatabaseError } from './booking-database-error.js';

const TRANSACTION_WAIT_MS = 2_000;
const TRANSACTION_TIMEOUT_MS = 8_000;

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
          create: booking.pullHistory().map((entry) => ({
            id: randomUUID(),
            action: entry.action,
            actorId: entry.actor.userId,
            actorRole: entry.actor.role,
            at: entry.at,
          })),
        },
      },
    });
  }
}

@Injectable()
export class PrismaBookingRepository implements BookingRepository {
  constructor(private readonly prisma: PrismaService) {}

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
