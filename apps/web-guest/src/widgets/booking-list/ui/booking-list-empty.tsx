import { Icon } from '@/shared/ui';

import { BOOKING_LIST_COPY } from '../config/booking-list-copy';

export const BookingListEmpty = () => (
  <div className="flex flex-col items-center gap-md border border-neutral-100 bg-surface-100 p-xl text-center">
    <Icon name="calendarX" className="size-12 text-primary-300" />
    <p className="text-body-lg text-neutral-300">{BOOKING_LIST_COPY.empty}</p>
  </div>
);
