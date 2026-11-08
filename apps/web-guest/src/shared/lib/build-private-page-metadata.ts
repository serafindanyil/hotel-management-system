import type { Metadata } from 'next';

import { HOTEL_NAME } from '@/shared/config';

export const buildPrivatePageMetadata = (title: string): Metadata => ({
  title: `${title} — ${HOTEL_NAME}`,
  robots: { index: false, follow: false },
});
