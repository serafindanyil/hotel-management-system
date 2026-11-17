import type { CalendarDate } from './calendar-date.js';

// The source of the current time; the hotel's calendar day follows its own time zone.
export abstract class Clock {
  abstract readonly timeZone: string;

  abstract now(): Date;

  abstract today(): CalendarDate;
}
