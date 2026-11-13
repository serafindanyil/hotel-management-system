'use client';

import type { DialogProps } from '../types/dialog-props';

import { useId } from 'react';

import { useDialogElement } from '../model/use-dialog-element';

export const Dialog = ({ isOpen, title, onClose, children }: DialogProps) => {
  const titleId = useId();
  const { ref } = useDialogElement({ isOpen });

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-full max-w-card border border-neutral-100 bg-surface-100 p-6 text-neutral-400 backdrop:bg-neutral-500/60"
    >
      <div className="flex flex-col gap-4">
        <h2 id={titleId} className="text-headline-sm">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
};
