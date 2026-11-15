import type { FieldErrorProps } from '@/shared/types';

export const FieldError = ({ id, message }: FieldErrorProps) =>
  message ? (
    <p id={id} className="text-sm text-destructive">
      {message}
    </p>
  ) : null;
