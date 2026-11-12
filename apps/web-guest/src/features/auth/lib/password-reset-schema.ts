import { z } from 'zod';

import { AUTH_VALIDATION_MESSAGES } from '../config/auth-copy';
import { MIN_NEW_PASSWORD_LENGTH } from '../config/password-rules';
import { EMAIL_SCHEMA } from './credentials-schema';

export const PASSWORD_RESET_REQUEST_SCHEMA = z.object({ email: EMAIL_SCHEMA });

export const NEW_PASSWORD_SCHEMA = z
  .object({
    password: z
      .string()
      .min(1, AUTH_VALIDATION_MESSAGES.newPasswordRequired)
      .min(MIN_NEW_PASSWORD_LENGTH, AUTH_VALIDATION_MESSAGES.passwordTooShort),
    confirmPassword: z.string().min(1, AUTH_VALIDATION_MESSAGES.confirmPasswordRequired),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    message: AUTH_VALIDATION_MESSAGES.passwordsMismatch,
    path: ['confirmPassword'],
  });
