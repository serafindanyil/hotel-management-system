import type { RoomCategory } from '../../catalog/index.js';
import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { DateRange } from './date-range.js';

export type CategoryRooms = { category: RoomCategory; rooms: number };

export type DayCategoryNights = { day: CalendarDate; category: RoomCategory; held: number };

export type CategoryBookings = { category: RoomCategory; bookings: number; nights: number };

export type MonthTotal = { month: number; totalMinor: number };

export type RegularClientRow = {
  guestId: string;
  displayName: string | null;
  email: string | null;
  stays: number;
  nights: number;
  totalMinor: number;
  bonusPoints: number;
  lastStay: CalendarDate;
};

// The reads the reports aggregate; a category or a day with nothing to count has no row.
export abstract class ReportQueries {
  // Rooms on sale now, per category.
  abstract roomsOnSale(): Promise<CategoryRooms[]>;

  // Counted nights per day and category, in rooms on sale now: stayed or checked-in nights, and confirmed
  // nights from today on.
  abstract roomNights(range: DateRange, today: CalendarDate): Promise<DayCategoryNights[]>;

  // Bookings checking in within the range, in any room, that count as made: stayed, checked in, or confirmed
  // and not yet over.
  abstract categoryBookings(range: DateRange, today: CalendarDate): Promise<CategoryBookings[]>;

  // Totals of the bookings checked out in each month of the year, months in the given time zone; a month with
  // nothing checked out has no row.
  abstract checkedOutTotals(year: number, timeZone: string): Promise<MonthTotal[]>;

  // Registered guests with at least minStays checked-out bookings, most stays first, then highest spending, then
  // email. The bonus points are the guest's whole balance, not only those of these bookings.
  abstract regularClients(minStays: number, timeZone: string): Promise<RegularClientRow[]>;
}
