import { z } from 'zod';

import { SIGN_IN_VALIDATION_MESSAGES } from '../config/auth-copy';
import { EMAIL_SCHEMA } from './email-schema';

export const SIGN_IN_SCHEMA = z.object({
  email: EMAIL_SCHEMA,
  password: z.string().min(1, SIGN_IN_VALIDATION_MESSAGES.passwordRequired),
});
