import Link from 'next/link';

import type { LinkButtonProps } from '../types/link-button-props';

import { buildButtonClass } from '@/shared/ui/button';

export const LinkButton = ({
  variant = 'primary',
  isFullWidth = false,
  className,
  ...props
}: LinkButtonProps) => (
  <Link className={buildButtonClass({ variant, isFullWidth, className })} {...props} />
);
