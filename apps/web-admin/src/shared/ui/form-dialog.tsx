import type { FormDialogProps } from '@/shared/types';

import { SAVE_COPY } from '@/shared/config';

import { Button } from './button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './dialog';
import { FieldSet } from './field';

export const FormDialog = ({
  title,
  description,
  isDisabled,
  submitSlot,
  onOpenChange,
  onSubmit,
  children,
}: FormDialogProps) => (
  <Dialog open onOpenChange={onOpenChange}>
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <form noValidate onSubmit={onSubmit} className="grid gap-4">
        <FieldSet disabled={isDisabled} className="min-w-0 gap-1">
          {children}
        </FieldSet>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline" disabled={isDisabled}>
              {SAVE_COPY.cancel}
            </Button>
          </DialogClose>
          {submitSlot}
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
);
