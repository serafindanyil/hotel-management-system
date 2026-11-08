import type { AlertProps, AlertVariant } from '../types/alert-props';

import { cn } from '@/shared/lib';

const ALERT_VARIANTS = {
  info: 'bg-secondary-100 text-neutral-400',
  error: 'bg-error-100 text-error-500',
} as const satisfies Record<AlertVariant, string>;

export const Alert = ({ variant = 'info', className, ...props }: AlertProps) => (
  <div
    role={variant === 'error' ? 'alert' : 'status'}
    className={cn('rounded-sm px-4 py-3 text-body-sm', ALERT_VARIANTS[variant], className)}
    {...props}
  />
);
