'use client';

import type { FrontDeskRowActionsProps } from '../types/front-desk-ui-props';

import { buildBookingRoute } from '@/shared/config';
import { RowActionsMenu } from '@/shared/ui';

import { BOOKING_ACTION_COPY, FRONT_DESK_COPY } from '../config/front-desk-copy';
import { buildBookingConfirm } from '../lib/build-booking-confirm';
import { useBookingAction } from '../model/use-booking-action';

export const FrontDeskRowActions = ({ booking, actions: allowed }: FrontDeskRowActionsProps) => {
  const { state, actions } = useBookingAction(booking.id);

  return (
    <RowActionsMenu
      items={[
        { kind: 'link', label: FRONT_DESK_COPY.viewDetails, href: buildBookingRoute(booking.id) },
        ...allowed.map((action) => ({
          kind: 'confirm' as const,
          label: BOOKING_ACTION_COPY[action].label,
          dialog: buildBookingConfirm({ booking, action, state, actions }),
        })),
      ]}
    />
  );
};
