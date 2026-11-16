import type { BookingDatesProps } from '../types/booking-panel-props';

import { DateField, SEARCH_DATES_COPY } from '@/features/search-dates';
import { Icon } from '@/shared/ui';

export const BookingDates = ({
  dates,
  isRangeInvalid,
  onCheckInChange,
  onCheckOutChange,
}: BookingDatesProps) => (
  <div className="flex flex-col gap-sm">
    <div className="grid grid-cols-2 gap-sm">
      <DateField
        label={SEARCH_DATES_COPY.checkInLabel}
        value={dates.checkIn}
        onChange={onCheckInChange}
        isInvalid={isRangeInvalid}
      />
      <DateField
        label={SEARCH_DATES_COPY.checkOutLabel}
        value={dates.checkOut}
        onChange={onCheckOutChange}
        isInvalid={isRangeInvalid}
      />
    </div>
    {isRangeInvalid && (
      <p role="alert" className="flex items-center gap-xs text-body-sm text-error-500">
        <Icon name="error" className="size-4" />
        <span>{SEARCH_DATES_COPY.dateRangeError}</span>
      </p>
    )}
  </div>
);
