import type { BonusEntryResponse } from '@/shared/types';
import type { BonusEntry } from '../types/bonus-view';

export const toBonusEntry = ({ bookingId, checkIn, checkOut, points }: BonusEntryResponse): BonusEntry => ({
  id: bookingId,
  checkIn,
  checkOut,
  points,
});
