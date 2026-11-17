import type { BookingDatesProps } from '../types/booking-panel-props';

import { DateRangeMessage, StayDatesField } from '@/features/search-dates';

export const BookingDates = ({
  dates,
  isRangeInvalid,
  onDatesChange,
  fieldRef,
}: BookingDatesProps) => (
  <div className="flex flex-col gap-sm">
    <StayDatesField
      dates={dates}
      onChange={onDatesChange}
      isInvalid={isRangeInvalid}
      buttonRef={fieldRef}
    />
    <DateRangeMessage isInvalid={isRangeInvalid} />
  </div>
);
