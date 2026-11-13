export const ROOM_CATALOG_COPY = {
  roomSingular: 'room',
  roomPlural: 'rooms',
  loading: 'Loading rooms',
  empty: 'No rooms match your filters.',
  clearFilters: 'Clear filters',
  error: 'Something went wrong. Please try again.',
  tryAgain: 'Try again',
} as const;

export const ROOMS_STALE_TIME_MS = 60_000;
export const SKELETON_CARD_COUNT = 6;
export const SKELETON_KEYS = Array.from({ length: SKELETON_CARD_COUNT }, (_, index) => `skeleton-${index}`);
