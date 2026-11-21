import type { BonusView } from '../application/bonus-view.js';
import type { BonusResponse } from './bonus.response.js';

export const toBonusResponse = (view: BonusView): BonusResponse => ({
  balance: view.balance,
  entries: view.entries.map((entry) => ({
    bookingId: entry.bookingId,
    checkIn: entry.checkIn.toString(),
    checkOut: entry.checkOut.toString(),
    points: entry.points,
    creditedAt: entry.creditedAt.toISOString(),
  })),
});
