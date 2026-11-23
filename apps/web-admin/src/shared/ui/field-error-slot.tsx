import type { FieldErrorSlotProps } from '@/shared/types';

import { FieldError } from './field';

export const FieldErrorSlot = ({ id, message }: FieldErrorSlotProps) => (
  <div id={id} aria-live="polite" className="min-h-5">
    <FieldError role="none">{message}</FieldError>
  </div>
);
