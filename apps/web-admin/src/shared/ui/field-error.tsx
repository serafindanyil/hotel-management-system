import type { FieldErrorProps } from '@/shared/types';

export const FieldError = ({ id, message }: FieldErrorProps) => (
  <p id={id} aria-live="polite" className="min-h-5 text-sm text-destructive">
    {message}
  </p>
);
