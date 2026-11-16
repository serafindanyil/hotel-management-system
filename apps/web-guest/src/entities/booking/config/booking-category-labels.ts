import type { BookingCategory } from '../types/booking-view';

export const BOOKING_CATEGORY_LABELS = {
  ECONOMY: 'Economy',
  STANDARD: 'Standard',
  LUXURY: 'Luxury',
} as const satisfies Record<BookingCategory, string>;
