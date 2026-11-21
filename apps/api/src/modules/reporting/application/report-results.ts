import type { RoomCategory } from '../../catalog/index.js';
import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { Money } from '../../../shared/money.js';

export type OccupancyFigures = {
  roomNightsHeld: number;
  roomNightsOffered: number;
  rate: number;
};

export type CategoryOccupancy = OccupancyFigures & { category: RoomCategory };

export type DayOccupancy = OccupancyFigures & { date: CalendarDate };

export type OccupancyResult = {
  from: CalendarDate;
  to: CalendarDate;
  overall: OccupancyFigures;
  byCategory: CategoryOccupancy[];
  byDay: DayOccupancy[];
};

export type CategoryPopularity = { category: RoomCategory; bookings: number; nights: number };

export type MonthlyRevenue = { month: number; revenue: Money };

export type RegularClient = {
  guestId: string;
  name: string;
  email: string | null;
  stays: number;
  nights: number;
  totalSpent: Money;
  bonusPoints: number;
  lastStayDate: CalendarDate;
};
