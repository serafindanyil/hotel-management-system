import { z } from 'zod';

import { PRICE_PATTERN } from '@/shared/lib';

import { SERVICE_VALIDATION_MESSAGES } from '../config/service-copy';
import { PRICING_UNITS, SERVICE_KINDS } from '../config/service-labels';

export const SERVICE_FORM_SCHEMA = z.object({
  name: z.string(),
  kind: z.enum(SERVICE_KINDS),
  priceUah: z.string().trim().regex(PRICE_PATTERN, SERVICE_VALIDATION_MESSAGES.priceInvalid),
  unit: z.enum(PRICING_UNITS),
});
