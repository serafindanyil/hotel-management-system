import { z } from 'zod';

import {
  isPriceInRange,
  isWholeNumberInRange,
  PRICE_PATTERN,
  WHOLE_NUMBER_PATTERN,
} from '@/shared/lib';

import { ROOM_VALIDATION_MESSAGES } from '../config/room-copy';
import { AMENITIES, ROOM_CATEGORIES } from '../config/room-labels';
import {
  ROOM_DESCRIPTION_MAX_LENGTH,
  ROOM_NUMBER_PATTERN,
  ROOM_PEOPLE_RANGE,
} from '../config/room-form-rules';

const hasNoRepeats = (items: readonly string[]): boolean => new Set(items).size === items.length;

const peopleCount = z
  .string()
  .trim()
  .regex(WHOLE_NUMBER_PATTERN, ROOM_VALIDATION_MESSAGES.wholeNumber)
  .refine(
    (value) => isWholeNumberInRange(value, ROOM_PEOPLE_RANGE),
    ROOM_VALIDATION_MESSAGES.peopleRange,
  );

export const ROOM_FORM_SCHEMA = z.object({
  number: z
    .string()
    .trim()
    .min(1, ROOM_VALIDATION_MESSAGES.numberRequired)
    .regex(ROOM_NUMBER_PATTERN, ROOM_VALIDATION_MESSAGES.numberInvalid),
  category: z.enum(ROOM_CATEGORIES),
  priceUah: z
    .string()
    .trim()
    .regex(PRICE_PATTERN, ROOM_VALIDATION_MESSAGES.priceInvalid)
    .refine(isPriceInRange, ROOM_VALIDATION_MESSAGES.priceRange),
  capacity: peopleCount,
  beds: peopleCount,
  amenities: z
    .array(z.enum(AMENITIES))
    .refine(hasNoRepeats, ROOM_VALIDATION_MESSAGES.amenitiesRepeated),
  description: z
    .string()
    .trim()
    .min(1, ROOM_VALIDATION_MESSAGES.descriptionRequired)
    .max(ROOM_DESCRIPTION_MAX_LENGTH, ROOM_VALIDATION_MESSAGES.descriptionTooLong),
});
