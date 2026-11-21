import { buildPrivatePageMetadata } from '@/shared/lib';

export const MY_BONUS_PAGE_COPY = {
  title: 'My rewards',
  howHeading: 'How points work',
  rulePrefix: 'You get 1 point for every full',
  ruleSuffix: 'of a stay’s total.',
  ruleFallback: 'Points are worked out from each stay’s total.',
  ruleLoading: 'Loading the bonus rate',
  error: 'We could not load your bonus points. Please try again.',
  tryAgain: 'Try again',
} as const;

export const MY_BONUS_METADATA = buildPrivatePageMetadata(MY_BONUS_PAGE_COPY.title);

export const STATIC_POINTS_RULES = [
  { icon: 'doorOpen', text: 'Points are added when you check out.' },
  { icon: 'calendarX', text: 'Cancelled bookings and no-shows earn no points.' },
] as const;

export const RATE_RULE_ICON = 'wallet';
