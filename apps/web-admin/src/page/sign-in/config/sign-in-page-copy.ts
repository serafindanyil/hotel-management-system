import type { Metadata } from 'next';

import { APP_NAME } from '@/shared/config';

export const SIGN_IN_PAGE_COPY = {
  title: 'Sign in',
  description: 'Sign in with your manager account.',
} as const;

export const SIGN_IN_PAGE_METADATA: Metadata = { title: `${SIGN_IN_PAGE_COPY.title} — ${APP_NAME}` };
