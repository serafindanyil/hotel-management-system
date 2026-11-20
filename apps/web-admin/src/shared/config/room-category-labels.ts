import type { RoomSummaryResponse } from '@/shared/types';

export const ROOM_CATEGORY_LABELS = {
  ECONOMY: 'Economy',
  STANDARD: 'Standard',
  LUXURY: 'Luxury',
} as const satisfies Record<RoomSummaryResponse['category'], string>;
