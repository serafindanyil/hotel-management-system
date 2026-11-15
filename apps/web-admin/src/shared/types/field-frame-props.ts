import type { ReactNode } from 'react';

export type FieldControlProps = {
  id: string;
  'aria-invalid': boolean;
  'aria-describedby'?: string;
  'aria-required'?: boolean;
};

export type FieldFrameProps = {
  label: string;
  error?: string;
  isRequired?: boolean;
  children: (control: FieldControlProps) => ReactNode;
};

export type FieldErrorProps = { id: string; message?: string };
