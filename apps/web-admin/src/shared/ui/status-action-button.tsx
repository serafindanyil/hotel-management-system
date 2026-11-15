'use client';

import type { StatusActionButtonProps } from '@/shared/types';

import { Alert, AlertDescription } from './alert';
import { Button } from './button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './dialog';

export const StatusActionButton = ({
  isOnSale,
  subject,
  copy,
  state,
  actions,
}: StatusActionButtonProps) => {
  const title = isOnSale ? copy.withdrawTitle : copy.restoreTitle;
  const description = isOnSale
    ? copy.withdrawDescription(subject)
    : copy.restoreDescription(subject);
  const confirmLabel = isOnSale ? copy.withdrawConfirm : copy.restoreConfirm;

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => actions.openChange(true)}>
        {isOnSale ? copy.withdrawLabel : copy.restoreLabel}
      </Button>
      <Dialog open={state.isOpen} onOpenChange={actions.openChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
          {state.errorMessage && (
            <Alert variant="destructive">
              <AlertDescription>{state.errorMessage}</AlertDescription>
            </Alert>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              disabled={state.isPending}
              onClick={() => actions.openChange(false)}
            >
              {copy.cancel}
            </Button>
            <Button disabled={state.isPending} onClick={actions.confirm}>
              {state.isPending ? copy.working : confirmLabel}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
