import type { BookingDatesProps } from '../types/booking-panel-props';

import { DateRangeMessage, StayDatesField } from '@/features/search-dates';
import { FieldMessage, Icon } from '@/shared/ui';

export const BookingDates = ({
  dates,
  isRangeInvalid,
  ruleMessage,
  onDatesChange,
  fieldRef,
}: BookingDatesProps) => (
  <div className="flex flex-col gap-sm">
    <StayDatesField
      dates={dates}
      onChange={onDatesChange}
      isInvalid={isRangeInvalid || ruleMessage !== null}
      buttonRef={fieldRef}
    />
    {ruleMessage ? (
      <FieldMessage className="flex items-center gap-xs">
        <Icon name="error" className="size-4 shrink-0" />
        {ruleMessage}
      </FieldMessage>
    ) : (
      <DateRangeMessage isInvalid={isRangeInvalid} />
    )}
  </div>
);
