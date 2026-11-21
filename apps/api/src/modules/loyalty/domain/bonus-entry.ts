import type { CalendarDate } from '../../../shared/calendar-date.js';

// The dates of a stay that earned points.
export type StayDates = { checkIn: CalendarDate; checkOut: CalendarDate };

// Points credited for one checked-out stay.
export class BonusEntry {
  constructor(
    readonly bookingId: string,
    readonly checkIn: CalendarDate,
    readonly checkOut: CalendarDate,
    readonly points: number,
    readonly creditedAt: Date,
  ) {}
}
