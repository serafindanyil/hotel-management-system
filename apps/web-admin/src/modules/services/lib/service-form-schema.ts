import { z } from 'zod';

import { isPriceInRange, PRICE_PATTERN } from '@/shared/lib';

import { SERVICE_VALIDATION_MESSAGES } from '../config/service-copy';
import { PRICING_UNITS, SERVICE_KINDS } from '../config/service-labels';
import { SERVICE_NAME_MAX_LENGTH } from '../config/service-rules';

export const SERVICE_FORM_SCHEMA = z.object({
  name: z
    .string()
    .trim()
    .min(1, SERVICE_VALIDATION_MESSAGES.nameRequired)
    .max(SERVICE_NAME_MAX_LENGTH, SERVICE_VALIDATION_MESSAGES.nameTooLong),
  kind: z.enum(SERVICE_KINDS),
  priceUah: z
    .string()
    .trim()
    .regex(PRICE_PATTERN, SERVICE_VALIDATION_MESSAGES.priceInvalid)
    .refine(isPriceInRange, SERVICE_VALIDATION_MESSAGES.priceRange),
  unit: z.enum(PRICING_UNITS),
});
