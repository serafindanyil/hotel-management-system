import type { RoomCategory } from '../../catalog/index.js';

export class OccupancyFiguresResponse {
  // Counted nights of rooms on sale, summed over the days.
  roomNightsHeld: number;

  // Rooms on sale times the days.
  roomNightsOffered: number;

  // Held divided by offered, four decimals; 0 when nothing is offered.
  rate: number;
}

export class CategoryOccupancyResponse extends OccupancyFiguresResponse {
  category: RoomCategory;
}

export class DayOccupancyResponse extends OccupancyFiguresResponse {
  // YYYY-MM-DD.
  date: string;
}

export class OccupancyReportResponse {
  // YYYY-MM-DD.
  from: string;

  // YYYY-MM-DD.
  to: string;

  overall: OccupancyFiguresResponse;

  // Always economy, standard and luxury, in that order.
  byCategory: CategoryOccupancyResponse[];

  // Every day of the range, earliest first.
  byDay: DayOccupancyResponse[];
}
