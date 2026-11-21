import type { FrontDeskSection } from '../types/front-desk-types';

export const FRONT_DESK_SECTIONS = [
  {
    key: 'pending',
    heading: 'Waiting for confirmation',
    empty: 'No bookings are waiting for confirmation.',
    actions: ['confirm', 'cancel'],
  },
  {
    key: 'arrivals',
    heading: 'Arrivals',
    empty: 'No arrivals for this date.',
    actions: ['checkIn', 'cancel'],
  },
  {
    key: 'inHouse',
    heading: 'In the hotel',
    empty: 'No guests are staying in the hotel.',
    actions: ['checkOut'],
  },
  {
    key: 'departures',
    heading: 'Departures',
    empty: 'No departures for this date.',
    actions: ['checkOut'],
  },
] as const satisfies readonly FrontDeskSection[];
