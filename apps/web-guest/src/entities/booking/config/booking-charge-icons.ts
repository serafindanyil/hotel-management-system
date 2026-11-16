import type { IconName } from '@/shared/ui';
import type { ChargeKind } from '../types/booking-view';

export const BOOKING_CHARGE_ICONS = {
  MEALS: 'meals',
  TRANSFER: 'shuttle',
  SPA: 'spa',
} as const satisfies Record<ChargeKind, IconName>;
