import type { RoomCategory } from '../../catalog/index.js';
import type { DateRange } from '../application/date-range.js';
import type {
  CategoryBookings,
  CategoryRooms,
  DayCategoryNights,
  MonthTotal,
  RegularClientRow,
} from '../application/report-queries.js';

import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../infrastructure/prisma/prisma.service.js';

import { ReportQueries } from '../application/report-queries.js';

import { CalendarDate } from '../../../shared/calendar-date.js';

type RoomNightRow = { day: Date; category: RoomCategory; held: number };

type MonthTotalRow = { month: number; total_minor: bigint };

type RegularClientSqlRow = {
  id: string;
  displayName: string | null;
  email: string | null;
  stays: number;
  nights: number;
  total_minor: bigint;
  bonus_points: number;
  last_stay: Date;
};

// Every value is bound as a parameter. Counts are cast to int in SQL, so they come back as numbers; sums of
// amounts are bigint and are converted here.
@Injectable()
export class PrismaReportQueries extends ReportQueries {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  roomsOnSale(): Promise<CategoryRooms[]> {
    return this.prisma.$queryRaw<CategoryRooms[]>`
      SELECT category, COUNT(*)::int AS rooms
      FROM "Room"
      WHERE "onSale"
      GROUP BY category`;
  }

  async roomNights(range: DateRange, today: CalendarDate): Promise<DayCategoryNights[]> {
    const from = range.from.toString();
    const to = range.to.toString();
    const rows = await this.prisma.$queryRaw<RoomNightRow[]>`
      WITH days AS (
        SELECT g::date AS d
        FROM generate_series(${from}::timestamp, ${to}::timestamp, interval '1 day') AS g
      )
      SELECT days.d AS day, r.category, COUNT(*)::int AS held
      FROM days
      JOIN "Booking" b ON b."checkIn" <= days.d AND days.d < b."checkOut"
      JOIN "Room" r ON r.id = b."roomId" AND r."onSale"
      WHERE b.status IN ('CHECKED_IN', 'CHECKED_OUT')
         OR (b.status = 'CONFIRMED' AND days.d >= ${today.toString()}::date)
      GROUP BY days.d, r.category`;
    return rows.map((row) => ({ day: CalendarDate.fromDate(row.day), category: row.category, held: row.held }));
  }

  categoryBookings(range: DateRange, today: CalendarDate): Promise<CategoryBookings[]> {
    return this.prisma.$queryRaw<CategoryBookings[]>`
      SELECT r.category, COUNT(*)::int AS bookings, SUM(b."checkOut" - b."checkIn")::int AS nights
      FROM "Booking" b
      JOIN "Room" r ON r.id = b."roomId"
      WHERE b."checkIn" BETWEEN ${range.from.toString()}::date AND ${range.to.toString()}::date
        AND (
          b.status IN ('CHECKED_IN', 'CHECKED_OUT')
          OR (b.status = 'CONFIRMED' AND b."checkOut" > ${today.toString()}::date)
        )
      GROUP BY r.category`;
  }

  async checkedOutTotals(year: number, timeZone: string): Promise<MonthTotal[]> {
    const rows = await this.prisma.$queryRaw<MonthTotalRow[]>`
      SELECT EXTRACT(MONTH FROM b."checkedOutAt" AT TIME ZONE ${timeZone}::text)::int AS month,
             SUM(b."totalMinor")::bigint AS total_minor
      FROM "Booking" b
      WHERE b.status = 'CHECKED_OUT'
        AND b."checkedOutAt" >= make_timestamptz(${year}::int, 1, 1, 0, 0, 0, ${timeZone}::text)
        AND b."checkedOutAt" < make_timestamptz(${year}::int + 1, 1, 1, 0, 0, 0, ${timeZone}::text)
      GROUP BY month`;
    return rows.map((row) => ({ month: row.month, totalMinor: Number(row.total_minor) }));
  }

  async regularClients(minStays: number, timeZone: string): Promise<RegularClientRow[]> {
    const rows = await this.prisma.$queryRaw<RegularClientSqlRow[]>`
      SELECT u.id, u."displayName", u.email, COUNT(*)::int AS stays,
             SUM(b."checkOut" - b."checkIn")::int AS nights,
             SUM(b."totalMinor")::bigint AS total_minor,
             COALESCE((SELECT SUM(e.points) FROM "BonusEntry" e WHERE e."guestId" = u.id), 0)::int AS bonus_points,
             MAX(b."checkedOutAt" AT TIME ZONE ${timeZone}::text)::date AS last_stay
      FROM "User" u
      JOIN "Booking" b ON b."guestId" = u.id AND b.status = 'CHECKED_OUT' AND b."checkedOutAt" IS NOT NULL
      GROUP BY u.id
      HAVING COUNT(*) >= ${minStays}::int
      ORDER BY stays DESC, total_minor DESC, u.email ASC`;
    return rows.map((row) => ({
      guestId: row.id,
      displayName: row.displayName,
      email: row.email,
      stays: row.stays,
      nights: row.nights,
      totalMinor: Number(row.total_minor),
      bonusPoints: row.bonus_points,
      lastStay: CalendarDate.fromDate(row.last_stay),
    }));
  }
}
