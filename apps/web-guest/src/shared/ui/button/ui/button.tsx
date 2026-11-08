import type { ButtonProps, ButtonVariant } from '../types/button-props';

import { cn } from '@/shared/lib';
import { Spinner } from '@/shared/ui/spinner';

const BUTTON_BASE_CLASS =
  'inline-flex h-touch-target items-center justify-center gap-2 rounded-sm px-5 text-label-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 disabled:cursor-not-allowed';

const BUTTON_VARIANTS = {
  primary:
    'bg-primary-300 text-surface-100 active:bg-primary-500 disabled:bg-neutral-100 disabled:text-neutral-300 lg:hover:bg-primary-400',
  secondary:
    'bg-transparent text-primary-400 disabled:text-neutral-300 lg:hover:bg-secondary-100',
} as const satisfies Record<ButtonVariant, string>;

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
    className={cn(BUTTON_BASE_CLASS, BUTTON_VARIANTS[variant], isFullWidth && 'w-full', className)}
    {...props}
  >
    {isLoading && <Spinner />}
    {children}
  </button>
);
