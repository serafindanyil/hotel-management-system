import type { ButtonVariant } from '../types/button-props';

import { cn } from '@/shared/lib';

const BUTTON_BASE_CLASS =
  'inline-flex h-touch-target items-center justify-center gap-2 rounded-sm px-5 text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 disabled:cursor-not-allowed';

const BUTTON_VARIANTS = {
  primary:
    'bg-primary-300 text-surface-100 active:bg-primary-500 disabled:bg-neutral-100 disabled:text-neutral-300 lg:hover:bg-primary-400',
  secondary: 'bg-transparent text-primary-400 disabled:text-neutral-300 lg:hover:bg-secondary-100',
  outline:
    'border border-primary-300 bg-transparent text-primary-300 active:bg-secondary-200 disabled:border-neutral-100 disabled:text-neutral-300 lg:hover:bg-secondary-100',
  outlineLight:
    'border border-surface-100 bg-transparent text-surface-100 disabled:text-neutral-200 lg:hover:bg-surface-100/15',
  destructive:
    'border border-error-500 bg-transparent text-error-500 disabled:text-neutral-300 lg:hover:bg-error-100/40',
} as const satisfies Record<ButtonVariant, string>;

type ButtonClassOptions = { variant: ButtonVariant; isFullWidth: boolean; className?: string };

export const buildButtonClass = ({ variant, isFullWidth, className }: ButtonClassOptions): string =>
  cn(BUTTON_BASE_CLASS, BUTTON_VARIANTS[variant], isFullWidth && 'w-full', className);
