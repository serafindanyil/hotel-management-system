'use client';

import type { ConfirmActionDialogProps } from '@/shared/types';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './alert-dialog';

export const ConfirmActionDialog = ({
  copy,
  state,
  actions,
  isDestructive = false,
}: ConfirmActionDialogProps) => {
  const handleOpenChange = (open: boolean): void => {
    if (!state.isPending) actions.openChange(open);
  };

  return (
    <AlertDialog open={state.isOpen} onOpenChange={handleOpenChange}>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>{copy.title}</AlertDialogTitle>
          <AlertDialogDescription>{copy.description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={state.isPending}>{copy.cancelLabel}</AlertDialogCancel>
          <AlertDialogAction
            variant={isDestructive ? 'destructive' : 'default'}
            disabled={state.isPending}
            onClick={(event) => {
              event.preventDefault();
              actions.confirm();
            }}
          >
            {state.isPending ? copy.pendingLabel : copy.confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
