import Link from 'next/link';

import type { TextLinkProps } from '../types/text-link-props';

import { cn } from '@/shared/lib';

export const TextLink = ({ className, ...props }: TextLinkProps) => (
  <Link
    className={cn('text-body-md text-primary-400 underline-offset-4 lg:hover:underline', className)}
    {...props}
  />
);
