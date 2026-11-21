import type { RoomCategory } from '../../catalog/index.js';
import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { DateRange } from './date-range.js';
import type { CategoryRooms, DayCategoryNights } from './report-queries.js';
import type { OccupancyFigures, OccupancyResult } from './report-results.js';

import { Injectable } from '@nestjs/common';

import { ROOM_CATEGORIES } from '../../catalog/index.js';

import { RangeReport } from './range-report.js';

type OccupancyRows = { rooms: CategoryRooms[]; nights: DayCategoryNights[] };

const RATE_SCALE = 10_000;

const toFigures = (held: number, offered: number): OccupancyFigures => ({
  roomNightsHeld: held,
  roomNightsOffered: offered,
  rate: offered === 0 ? 0 : Math.round((held / offered) * RATE_SCALE) / RATE_SCALE,
});

const addTo = <Key>(totals: Map<Key, number>, key: Key, amount: number): void => {
  totals.set(key, (totals.get(key) ?? 0) + amount);
};

// The share of room nights held out of the room nights offered, per day, per category and overall. A room
// counts only while it is on sale now, so withdrawing a room removes its past nights from the figures too.
@Injectable()
export class OccupancyReport extends RangeReport<OccupancyRows, OccupancyResult> {
  protected async fetch(range: DateRange, today: CalendarDate): Promise<OccupancyRows> {
    const [rooms, nights] = await Promise.all([
      this.queries.roomsOnSale(),
      this.queries.roomNights(range, today),
    ]);
    return { rooms, nights };
  }

  protected aggregate(rows: OccupancyRows, range: DateRange): OccupancyResult {
    const dayCount = range.days();
    const roomsOf = new Map<RoomCategory, number>(rows.rooms.map((row) => [row.category, row.rooms]));
    const heldByCategory = new Map<RoomCategory, number>();
    const heldByDay = new Map<string, number>();
    for (const row of rows.nights) {
      addTo(heldByCategory, row.category, row.held);
      addTo(heldByDay, row.day.toString(), row.held);
    }

    const byCategory = ROOM_CATEGORIES.map((category) => ({
      category,
      ...toFigures(heldByCategory.get(category) ?? 0, (roomsOf.get(category) ?? 0) * dayCount),
    }));
    const roomsOnSale = rows.rooms.reduce((sum, row) => sum + row.rooms, 0);
    const byDay = Array.from({ length: dayCount }, (_, index) => {
      const date = range.from.addDays(index);
      return { date, ...toFigures(heldByDay.get(date.toString()) ?? 0, roomsOnSale) };
    });
    const overall = toFigures(
      byCategory.reduce((sum, row) => sum + row.roomNightsHeld, 0),
      byCategory.reduce((sum, row) => sum + row.roomNightsOffered, 0),
    );
    return { from: range.from, to: range.to, overall, byCategory, byDay };
  }
}
