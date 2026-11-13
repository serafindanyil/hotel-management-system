'use client';

import type { DialogClasses, DialogProps, DialogVariant } from '../types/dialog-props';

import { useId } from 'react';

import { useDialogElement } from '../model/use-dialog-element';

const DIALOG_VARIANTS = {
  card: {
    dialog:
      'm-auto w-full max-w-card border border-neutral-100 bg-surface-100 p-6 text-neutral-400 backdrop:bg-neutral-500/60',
    body: 'flex flex-col gap-4',
    title: 'text-headline-sm',
  },
  fullscreen: {
    dialog:
      'm-0 size-full max-h-none max-w-none border-0 bg-neutral-500 p-0 text-surface-100 backdrop:bg-neutral-500',
    body: 'size-full',
    title: 'sr-only',
  },
  sheet: {
    dialog:
      'm-0 size-full max-h-none max-w-none border-0 bg-surface-100 p-0 text-neutral-400 backdrop:bg-surface-100',
    body: 'flex size-full flex-col',
    title: 'sr-only',
  },
} as const satisfies Record<DialogVariant, DialogClasses>;

export const Dialog = ({ isOpen, title, onClose, children, variant = 'card' }: DialogProps) => {
  const titleId = useId();
  const { ref } = useDialogElement({ isOpen });
  const classes = DIALOG_VARIANTS[variant];

  return (
    <dialog ref={ref} aria-labelledby={titleId} onClose={onClose} className={classes.dialog}>
      <div className={classes.body}>
        <h2 id={titleId} className={classes.title}>
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
};
