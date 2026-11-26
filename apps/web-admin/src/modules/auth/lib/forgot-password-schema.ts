import { z } from 'zod';

import { EMAIL_SCHEMA } from './email-schema';

export const FORGOT_PASSWORD_SCHEMA = z.object({ email: EMAIL_SCHEMA });
