import { z } from 'zod';

import { PRICE_PATTERN } from '@/shared/lib';

import { ROOM_VALIDATION_MESSAGES } from '../config/room-copy';
import { AMENITIES, ROOM_CATEGORIES } from '../config/room-labels';

const WHOLE_NUMBER_PATTERN = /^\d+$/;

export const ROOM_FORM_SCHEMA = z.object({
  number: z.string(),
  category: z.enum(ROOM_CATEGORIES),
  priceUah: z.string().trim().regex(PRICE_PATTERN, ROOM_VALIDATION_MESSAGES.priceInvalid),
  capacity: z.string().trim().regex(WHOLE_NUMBER_PATTERN, ROOM_VALIDATION_MESSAGES.wholeNumber),
  beds: z.string().trim().regex(WHOLE_NUMBER_PATTERN, ROOM_VALIDATION_MESSAGES.wholeNumber),
  amenities: z.array(z.enum(AMENITIES)),
  description: z.string(),
});
