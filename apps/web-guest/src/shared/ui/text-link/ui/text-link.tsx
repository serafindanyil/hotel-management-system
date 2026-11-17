import Link from 'next/link';

import type { TextLinkHover, TextLinkProps } from '../types/text-link-props';

import { cn } from '@/shared/lib';

const HOVER_CLASSES = {
  underline: 'lg:hover:underline',
  fill: 'rounded-sm transition-colors duration-state-change ease-state-change lg:hover:bg-secondary-100',
} as const satisfies Record<TextLinkHover, string>;

export const TextLink = ({ hover = 'underline', className, ...props }: TextLinkProps) => (
  <Link
    className={cn('text-body-md text-primary-400 underline-offset-4', HOVER_CLASSES[hover], className)}
    {...props}
  />
);
