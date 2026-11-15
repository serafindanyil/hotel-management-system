import Link from 'next/link';

import { HOTEL_NAME, ROUTES } from '@/shared/config';

import { SITE_HEADER_COPY } from '../config/site-header-copy';

export const HeaderLogo = () => (
  <Link
    href={ROUTES.home}
    aria-label={SITE_HEADER_COPY.logoLabel}
    className="inline-flex h-touch-target items-center gap-3 text-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-100"
  >
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="size-8 shrink-0"
    >
      <rect x="3" y="3" width="18" height="18" />
      <path d="M8 21V11C8 8.79 9.79 7 12 7C14.21 7 16 8.79 16 11V21" />
    </svg>
    <span className="text-headline-sm font-medium tracking-tight">{HOTEL_NAME}</span>
  </Link>
);
