import type { AdditionalServiceKind } from '../types/additional-service-kind';

export const ADDITIONAL_SERVICE_KINDS = [
  'MEALS',
  'TRANSFER',
  'SPA',
] as const satisfies readonly AdditionalServiceKind[];

export const ADDITIONAL_SERVICE_LABELS = {
  MEALS: 'Meals',
  TRANSFER: 'Transfer',
  SPA: 'SPA',
} as const satisfies Record<AdditionalServiceKind, string>;

export const ADDITIONAL_SERVICE_TEASERS = {
  MEALS: 'Breakfast and dinner at the hotel.',
  TRANSFER: 'To and from the airport or station.',
  SPA: 'Relax after a day out.',
} as const satisfies Record<AdditionalServiceKind, string>;
