import type { InputHTMLAttributes, ReactNode } from 'react';

export type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  description?: string;
  isMessageReserved?: boolean;
  endSlot?: ReactNode;
  labelClassName?: string;
};
