import type { ReactNode } from 'react';

export type DialogVariant = 'card' | 'fullscreen' | 'sheet';

export type DialogProps = {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  variant?: DialogVariant;
};

export type DialogClasses = { dialog: string; body: string; title: string };
