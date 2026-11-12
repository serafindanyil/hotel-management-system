import { z } from 'zod';

import { AUTH_VALIDATION_MESSAGES } from '../config/auth-copy';
import { MIN_NEW_PASSWORD_LENGTH } from '../config/password-rules';

export const EMAIL_SCHEMA = z
  .string()
  .trim()
  .min(1, AUTH_VALIDATION_MESSAGES.emailRequired)
  .pipe(z.email(AUTH_VALIDATION_MESSAGES.emailInvalid));

const PASSWORD_SCHEMA = z.string().min(1, AUTH_VALIDATION_MESSAGES.passwordRequired);

export const SIGN_IN_SCHEMA = z.object({ email: EMAIL_SCHEMA, password: PASSWORD_SCHEMA });

export const SIGN_UP_SCHEMA = z.object({
  email: EMAIL_SCHEMA,
  password: PASSWORD_SCHEMA.min(MIN_NEW_PASSWORD_LENGTH, AUTH_VALIDATION_MESSAGES.passwordTooShort),
});
