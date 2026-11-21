import type { CalendarDate } from '../../../shared/calendar-date.js';

import { InvalidStayError } from './errors.js';

export const MAX_NIGHTS = 30;
export const MAX_DAYS_AHEAD = 365;

// The nights from check-in up to, but not including, check-out.
export class StayPeriod {
  private constructor(
    readonly checkIn: CalendarDate,
    readonly checkOut: CalendarDate,
  ) {}

  static create(checkIn: CalendarDate, checkOut: CalendarDate, today: CalendarDate): StayPeriod {
    if (!checkOut.isAfter(checkIn)) {
      throw new InvalidStayError('Check-out must be after check-in.');
    }
    if (checkIn.isBefore(today)) {
      throw new InvalidStayError('Check-in cannot be in the past.');
    }
    if (checkIn.daysUntil(checkOut) > MAX_NIGHTS) {
      throw new InvalidStayError(`A stay can be at most ${MAX_NIGHTS} nights.`);
    }
    if (today.daysUntil(checkIn) > MAX_DAYS_AHEAD) {
      throw new InvalidStayError(`Check-in must be within the next ${MAX_DAYS_AHEAD} days.`);
    }
    return new StayPeriod(checkIn, checkOut);
  }

  // Rebuilds a stored stay; its dates were checked when the booking was made.
  static restore(checkIn: CalendarDate, checkOut: CalendarDate): StayPeriod {
    return new StayPeriod(checkIn, checkOut);
  }

  // The same stay with a later check-out; the stay may already have started.
  extendTo(newCheckOut: CalendarDate): StayPeriod {
    if (!newCheckOut.isAfter(this.checkOut)) {
      throw new InvalidStayError('The new check-out must be after the current check-out.');
    }
    if (this.checkIn.daysUntil(newCheckOut) > MAX_NIGHTS) {
      throw new InvalidStayError(`A stay can be at most ${MAX_NIGHTS} nights.`);
    }
    return new StayPeriod(this.checkIn, newCheckOut);
  }

  nights(): number {
    return this.checkIn.daysUntil(this.checkOut);
  }
}
