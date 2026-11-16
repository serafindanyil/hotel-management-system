import type { BookingDatesProps } from '../types/booking-panel-props';

import { DateRangeFields, DateRangeMessage } from '@/features/search-dates';

export const BookingDates = ({ dates, isRangeInvalid, onDatesChange }: BookingDatesProps) => (
  <div className="flex flex-col gap-sm">
    <div className="grid grid-cols-2 gap-sm">
      <DateRangeFields
        dates={dates}
        onChange={onDatesChange}
        isCheckInInvalid={isRangeInvalid}
        isCheckOutInvalid={isRangeInvalid}
        isPanelEndAligned
      />
    </div>
    <DateRangeMessage isInvalid={isRangeInvalid} />
  </div>
);
