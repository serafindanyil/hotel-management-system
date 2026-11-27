import type { ConfirmActionDialogProps } from '@/shared/types';
import type { BuildBookingConfirmOptions } from '../types/front-desk-types';

import { BOOKING_ACTION_COPY, FRONT_DESK_DIALOG_COPY } from '../config/front-desk-copy';
import { buildBookingSummary } from './build-booking-summary';

export const buildBookingConfirm = ({
  booking,
  action,
  state,
  actions,
}: BuildBookingConfirmOptions): ConfirmActionDialogProps => {
  const copy = BOOKING_ACTION_COPY[action];

  return {
    copy: {
      title: copy.title,
      description: copy.describe(buildBookingSummary(booking)),
      confirmLabel: copy.confirm,
      pendingLabel: FRONT_DESK_DIALOG_COPY.working,
      cancelLabel: FRONT_DESK_DIALOG_COPY.dismiss,
    },
    state: { isOpen: state.openAction === action, isPending: state.isPending },
    actions: {
      openChange: (open) => actions.openChange(action, open),
      confirm: () => actions.confirm(action),
    },
    isDestructive: action === 'cancel',
  };
};
