import type { BookingStatus } from '../../../generated/prisma/client.js';
import type { AvailabilityQuery } from '../application/availability-query.js';
import type { StayPeriod } from '../domain/stay-period.js';

import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../infrastructure/prisma/prisma.service.js';

const HOLDING_STATUSES: BookingStatus[] = ['PENDING', 'CONFIRMED', 'CHECKED_IN', 'CHECKED_OUT'];

@Injectable()
export class PrismaAvailabilityQuery implements AvailabilityQuery {
  constructor(private readonly prisma: PrismaService) {}

  async bookedRoomIds(stay: StayPeriod): Promise<string[]> {
    const bookings = await this.prisma.booking.findMany({
      where: {
        status: { in: HOLDING_STATUSES },
        checkIn: { lt: stay.checkOut.toDate() },
        checkOut: { gt: stay.checkIn.toDate() },
      },
      select: { roomId: true },
      distinct: ['roomId'],
    });
    return bookings.map((booking) => booking.roomId);
  }
}
