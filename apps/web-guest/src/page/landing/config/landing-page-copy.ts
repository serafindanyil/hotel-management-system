import type { Metadata } from 'next';
import type { AdditionalServiceKind } from '@/entities/additional-service';

import type { LandingIconName } from './landing-icons';

import { HOTEL_NAME } from '@/shared/config';

export const LANDING_PAGE_COPY = {
  heroTitle: `Your stay at ${HOTEL_NAME}`,
  heroSubtitle: 'Book online in a minute. Pay when you arrive.',
  browseRooms: 'Browse all rooms',
  stepsLabel: 'How booking works',
  categoriesTitle: 'Rooms for every trip',
  categoriesSubtitle: 'Pick the category that fits your stay.',
  categoriesLoading: 'Loading starting prices',
  fromPrice: 'from',
  comingSoon: 'Coming soon',
  roomAltSuffix: 'room',
  seeRooms: 'See rooms',
  extrasTitle: 'Make your stay easier',
  extrasNote: 'Add extras when you book a room.',
  bonusTitle: 'Earn bonus points for every stay',
  bonusFallback: 'Collect points on every stay and spend them on the next one.',
  bonusRatePrefix: 'Get 1 point for every',
  bonusRateSuffix: 'you spend. Points are added when you check out.',
  bonusLoading: 'Loading the bonus rate',
  createAccount: 'Create an account',
  seeBonus: 'See my bonus',
} as const;

export const BOOKING_STEPS = [
  { key: 'dates', title: 'Choose your dates', icon: 'calendar' },
  { key: 'room', title: 'Pick room & extras', icon: 'bed' },
  { key: 'pay', title: 'Pay at the hotel', icon: 'key' },
] as const satisfies readonly { key: string; title: string; icon: LandingIconName }[];

export const EXTRA_ICONS = {
  MEALS: 'meals',
  TRANSFER: 'shuttle',
  SPA: 'spa',
} as const satisfies Record<AdditionalServiceKind, LandingIconName>;

export const CATEGORY_DESCRIPTIONS = {
  ECONOMY: 'Compact and comfortable for short stays.',
  STANDARD: 'More space and comfort for a relaxed stay.',
  LUXURY: 'Our most spacious rooms, with every amenity.',
} as const;

export const LANDING_METADATA = {
  title: `${HOTEL_NAME} — book your room online`,
  description:
    'Choose from Economy, Standard and Luxury rooms, add meals, a transfer or SPA, and pay at the hotel.',
} as const satisfies Metadata;

export const LANDING_STALE_TIME_MS = 60_000;
