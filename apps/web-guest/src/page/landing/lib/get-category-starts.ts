import type { RoomSummaryResponse } from '@/shared/types';

import type { CategoryStarts } from '../types/landing-page-types';

export const getCategoryStarts = (rooms: readonly RoomSummaryResponse[]): CategoryStarts => {
  const starts: CategoryStarts = {};
  for (const room of rooms) {
    if (!room.onSale) continue;
    const current = starts[room.category];
    const amountMinor = room.nightlyPrice.amountMinor;
    if (current && current.amountMinor <= amountMinor) continue;
    starts[room.category] = { amountMinor, photoUrl: room.firstPhoto?.url };
  }
  return starts;
};
