import type { BookingConfirmedProps } from '../types/booking-panel-props';

import { BOOKING_COPY, CHECK_IN_TIME, formatNightCount } from '@/entities/booking';
import { ROUTES } from '@/shared/config';
import { formatMoney, formatStayRange } from '@/shared/lib';
import { Icon, TextLink } from '@/shared/ui';

import { MOCK_BOOKING_REFERENCE } from '../api/mock-data';
import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';

const formatExtrasSummary = (extraLabels: readonly string[]): string =>
  extraLabels.length > 0
    ? `${BOOKING_PANEL_COPY.extrasSummaryPrefix} ${extraLabels.join(BOOKING_COPY.extrasSeparator)}`
    : `${BOOKING_PANEL_COPY.extrasSummaryPrefix} ${BOOKING_PANEL_COPY.noExtrasSummary}`;

export const BookingConfirmed = ({ title, confirmation }: BookingConfirmedProps) => {
  const { dates, extraLabels, quote } = confirmation;
  return (
    <div className="flex flex-col gap-lg">
      <div className="flex flex-col gap-sm">
        <Icon name="circleCheck" className="size-10 text-primary-300" />
        <h2 className="text-headline-sm text-neutral-400">{BOOKING_PANEL_COPY.confirmedHeading}</h2>
        <p className="text-body-sm text-neutral-300">
          {`${BOOKING_PANEL_COPY.referenceLabel} ${MOCK_BOOKING_REFERENCE}`}
        </p>
      </div>
      <ul className="flex flex-col gap-xs border-y border-neutral-100 py-md text-body-sm text-neutral-400">
        <li className="font-medium">{title}</li>
        <li>{`${formatStayRange(dates.checkIn, dates.checkOut)}${BOOKING_COPY.nightsSeparator}${formatNightCount(quote.nights)}`}</li>
        <li>{formatExtrasSummary(extraLabels)}</li>
        <li className="pt-xs font-price text-price-md tabular-nums">
          {`${BOOKING_PANEL_COPY.totalLabel} ${formatMoney(quote.totalMinor)}`}
        </li>
      </ul>
      <p className="text-body-md text-neutral-300">
        {`${BOOKING_PANEL_COPY.payNotePrefix} ${CHECK_IN_TIME}.`}
      </p>
      <TextLink
        href={ROUTES.accountBookings}
        className="inline-flex min-h-touch-target items-center justify-center font-medium"
      >
        {BOOKING_PANEL_COPY.goToBookings}
      </TextLink>
    </div>
  );
};
