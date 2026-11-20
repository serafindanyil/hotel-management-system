import type { CalendarDate } from '../../../shared/calendar-date.js';

const MS_PER_HOUR = 3_600_000;

// The rule that tells until when a guest may cancel a confirmed booking: a number of hours
// before the hotel's check-in time on the arrival date.
export class CancellationPolicy {
  constructor(
    readonly windowHours: number,
    readonly checkInHour: number,
    readonly timeZone: string,
  ) {}

  static fromSettings(
    settings: { cancellationWindowHours: number; checkInHour: number },
    timeZone: string,
  ): CancellationPolicy {
    return new CancellationPolicy(settings.cancellationWindowHours, settings.checkInHour, timeZone);
  }

  // The last instant the guest may cancel.
  deadline(checkIn: CalendarDate): Date {
    const checkInInstant = checkIn.atHour(this.checkInHour, this.timeZone);
    return new Date(checkInInstant.getTime() - this.windowHours * MS_PER_HOUR);
  }

  guestMayCancel(checkIn: CalendarDate, now: Date): boolean {
    return now.getTime() < this.deadline(checkIn).getTime();
  }
}
