import { z } from 'zod';

import { SIGN_IN_VALIDATION_MESSAGES } from '../config/auth-copy';

export const EMAIL_SCHEMA = z
  .string()
  .trim()
  .min(1, SIGN_IN_VALIDATION_MESSAGES.emailRequired)
  .pipe(z.email(SIGN_IN_VALIDATION_MESSAGES.emailInvalid));
