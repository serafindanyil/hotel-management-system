import type { LogoMarkProps } from '../types/logo-mark-props';

import { cn } from '@/shared/lib';

export const LogoMark = ({ size, strokeWidth, className }: LogoMarkProps) => (
  <svg
    aria-hidden
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    className={cn('shrink-0', className)}
  >
    <rect x="3" y="3" width="18" height="18" />
    <path d="M8 21V11C8 8.79 9.79 7 12 7C14.21 7 16 8.79 16 11V21" />
  </svg>
);
