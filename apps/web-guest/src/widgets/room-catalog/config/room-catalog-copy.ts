export const ROOM_CATALOG_COPY = {
  roomSingular: 'room',
  roomPlural: 'rooms',
  loading: 'Loading rooms',
  empty: 'No rooms match your filters.',
  invalidDates: 'These dates are not valid',
  clearFilters: 'Clear filters',
  error: 'Something went wrong. Please try again.',
  tryAgain: 'Try again',
  search: 'Search',
} as const;

export const CATALOG_BANNER_PHOTO = '/images/hero-lobby.jpg';

export const SKELETON_CARD_COUNT = 6;
export const SKELETON_KEYS = Array.from({ length: SKELETON_CARD_COUNT }, (_, index) => `skeleton-${index}`);
