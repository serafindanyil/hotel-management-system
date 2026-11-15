import Link from 'next/link';

import { HOTEL_NAME, ROUTES } from '@/shared/config';
import { LogoMark } from '@/shared/ui';

import { SITE_HEADER_COPY } from '../config/site-header-copy';

export const HeaderLogo = () => (
  <Link
    href={ROUTES.home}
    aria-label={SITE_HEADER_COPY.logoLabel}
    className="inline-flex h-touch-target items-center gap-3 text-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-100"
  >
    <LogoMark size={32} strokeWidth={1.5} />
    <span className="text-headline-sm font-medium tracking-tight">{HOTEL_NAME}</span>
  </Link>
);
