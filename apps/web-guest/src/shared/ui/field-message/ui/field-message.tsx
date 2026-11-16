import type { FieldMessageProps } from '../types/field-message-props';

import { cn } from '@/shared/lib';

export const FieldMessage = ({ className, ...props }: FieldMessageProps) => (
  <p
    aria-live="polite"
    className={cn('min-h-field-message text-body-sm text-error-500', className)}
    {...props}
  />
);
