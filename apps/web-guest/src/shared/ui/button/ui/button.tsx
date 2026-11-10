import type { ButtonProps } from '../types/button-props';

import { Spinner } from '@/shared/ui/spinner';

import { buildButtonClass } from '../lib/build-button-class';

export const Button = ({
  variant = 'primary',
  isLoading = false,
  isFullWidth = false,
  disabled,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) => (
  <button
    type={type}
    disabled={disabled || isLoading}
    aria-busy={isLoading}
    className={buildButtonClass({ variant, isFullWidth, className })}
    {...props}
  >
    {isLoading && <Spinner />}
    {children}
  </button>
);
