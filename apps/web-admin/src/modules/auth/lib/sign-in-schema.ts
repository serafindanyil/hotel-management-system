import { z } from 'zod';

import { SIGN_IN_VALIDATION_MESSAGES } from '../config/auth-copy';

export const SIGN_IN_SCHEMA = z.object({
  email: z
    .string()
    .trim()
    .min(1, SIGN_IN_VALIDATION_MESSAGES.emailRequired)
    .pipe(z.email(SIGN_IN_VALIDATION_MESSAGES.emailInvalid)),
  password: z.string().min(1, SIGN_IN_VALIDATION_MESSAGES.passwordRequired),
});
