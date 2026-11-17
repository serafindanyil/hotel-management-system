import type { BookingDatesProps } from '../types/booking-panel-props';

import { DateRangeMessage, StayDatesField } from '@/features/search-dates';

export const BookingDates = ({ dates, isRangeInvalid, onDatesChange }: BookingDatesProps) => (
  <div className="flex flex-col gap-sm">
    <StayDatesField
      dates={dates}
      onChange={onDatesChange}
      isInvalid={isRangeInvalid}
    />
    <DateRangeMessage isInvalid={isRangeInvalid} />
  </div>
);
