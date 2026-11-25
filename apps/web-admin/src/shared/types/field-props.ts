import type { ComponentProps } from 'react';

export type TextFieldProps = Omit<ComponentProps<'input'>, 'id' | 'value' | 'onChange'> & {
  label: string;
  value: string;
  error?: string;
  isRequired?: boolean;
  onChange: (value: string) => void;
};

export type SelectFieldOption<TValue extends string> = { value: TValue; label: string };

export type SelectFieldProps<TValue extends string> = {
  label: string;
  value: TValue;
  options: readonly SelectFieldOption<TValue>[];
  error?: string;
  isRequired?: boolean;
  onChange: (value: TValue) => void;
};
