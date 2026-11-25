import type { ConfirmActionDialogProps, StatusConfirmOptions } from '@/shared/types';

export const buildStatusConfirm = ({
  isOnSale,
  subject,
  copy,
  state,
  actions,
}: StatusConfirmOptions): ConfirmActionDialogProps => ({
  copy: {
    title: isOnSale ? copy.withdrawTitle : copy.restoreTitle,
    description: isOnSale ? copy.withdrawDescription(subject) : copy.restoreDescription(subject),
    confirmLabel: isOnSale ? copy.withdrawConfirm : copy.restoreConfirm,
    pendingLabel: copy.working,
    cancelLabel: copy.cancel,
  },
  state,
  actions,
});
