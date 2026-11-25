import type { FormEventHandler, ReactNode } from 'react';

export type FormDialogProps = {
  title: string;
  description: string;
  isDisabled: boolean;
  submitSlot: ReactNode;
  onOpenChange: (open: boolean) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  children: ReactNode;
};
