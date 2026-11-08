import type { TextFieldProps } from '@/shared/ui/text-field';

export type PasswordFieldProps = Omit<TextFieldProps, 'type' | 'endSlot'> & {
  showLabel: string;
  hideLabel: string;
};
