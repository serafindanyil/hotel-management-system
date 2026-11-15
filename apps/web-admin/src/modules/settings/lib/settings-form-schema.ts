import { z } from 'zod';

import { WHOLE_NUMBER_PATTERN } from '@/shared/lib';

import { SETTINGS_VALIDATION_MESSAGES } from '../config/settings-copy';

const wholeNumber = z
  .string()
  .trim()
  .regex(WHOLE_NUMBER_PATTERN, SETTINGS_VALIDATION_MESSAGES.wholeNumber);

export const SETTINGS_FORM_SCHEMA = z.object({
  checkInHour: wholeNumber,
  checkOutHour: wholeNumber,
  cancellationWindowHours: wholeNumber,
  bonusRateUah: wholeNumber,
});
