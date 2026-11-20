import type { CancelBookingDialogProps } from '../types/cancel-booking';

import { Button, Dialog, FieldMessage } from '@/shared/ui';

import { CANCEL_BOOKING_COPY as COPY } from '../config/cancel-booking-copy';

export const CancelBookingDialog = ({
  summary,
  isOpen,
  isPending,
  notice,
  onClose,
  onConfirm,
}: CancelBookingDialogProps) => (
  <Dialog isOpen={isOpen} title={COPY.dialogTitle} onClose={onClose}>
    <p className="text-body-md font-medium text-neutral-400">{summary}</p>
    <p className="text-body-md text-neutral-300">{COPY.dialogText}</p>
    <FieldMessage role="alert">{notice?.message}</FieldMessage>
    <div className="flex flex-col-reverse gap-sm sm:flex-row sm:justify-end">
      <Button type="button" variant="secondary" onClick={onClose}>
        {COPY.keep}
      </Button>
      <Button type="button" isLoading={isPending} onClick={onConfirm}>
        {notice?.canRetry ? COPY.retry : COPY.confirm}
      </Button>
    </div>
  </Dialog>
);
