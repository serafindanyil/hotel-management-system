import type { IconName } from '@/shared/ui';
import type { Amenity } from '../types/room-labels';

export const AMENITY_ICONS = {
  WIFI: 'wifi',
  AIR_CONDITIONING: 'snowflake',
  TV: 'tv',
  MINIBAR: 'minibar',
  BALCONY: 'balcony',
  SAFE: 'safe',
  KETTLE: 'kettle',
  BATHTUB: 'bathtub',
} as const satisfies Record<Amenity, IconName>;
