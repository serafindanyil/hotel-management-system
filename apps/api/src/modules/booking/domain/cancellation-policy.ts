import type { CalendarDate } from '../../../shared/calendar-date.js';

// The rule that tells until when a guest may cancel a confirmed booking.
export interface CancellationPolicy {
  deadline(checkIn: CalendarDate): Date;
}
