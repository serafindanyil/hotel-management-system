import type { BookingExtraOption } from '../types/booking-panel-view';

export const BOOKING_EXTRAS_MOCK: readonly BookingExtraOption[] = [
  { id: 'breakfast', group: 'meals', label: 'Breakfast', unit: 'night', unitPriceMinor: 30000 },
  { id: 'dinner', group: 'meals', label: 'Dinner', unit: 'night', unitPriceMinor: 45000 },
  { id: 'shuttle', group: 'shuttle', label: 'Airport shuttle', unit: 'stay', unitPriceMinor: 60000 },
  { id: 'spa', group: 'spa', label: 'Spa access', unit: 'stay', unitPriceMinor: 50000 },
];

export const MOCK_BOOKING_REFERENCE = 'HM-9Q2D-0427';
