import { buildPrivatePageMetadata } from '@/shared/lib';

export const MY_BONUS_PAGE_COPY = {
  title: 'My rewards',
  howHeading: 'How points work',
} as const;

export const MY_BONUS_METADATA = buildPrivatePageMetadata(MY_BONUS_PAGE_COPY.title);

export const POINTS_RULES = [
  { icon: 'wallet', text: 'You get 1 point for every full 100 UAH of a stay’s total.' },
  { icon: 'doorOpen', text: 'Points are added when you check out.' },
  { icon: 'calendarX', text: 'Cancelled bookings and no-shows earn no points.' },
] as const;
