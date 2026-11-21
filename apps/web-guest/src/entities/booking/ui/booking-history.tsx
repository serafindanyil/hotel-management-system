import type { BookingHistoryProps } from '../types/booking-props';

import { BOOKING_COPY } from '../config/booking-copy';

export const BookingHistory = ({ entries }: BookingHistoryProps) => (
  <section aria-label={BOOKING_COPY.historyHeading} className="flex flex-col gap-md">
    <h2 className="text-title-md font-medium text-neutral-400">{BOOKING_COPY.historyHeading}</h2>
    <ol className="flex flex-col">
      {entries.map((entry) => (
        <li key={`${entry.action}-${entry.at}`} className="group flex gap-md">
          <span aria-hidden className="flex flex-col items-center pt-2">
            <span className="size-2 shrink-0 rounded-full bg-primary-300" />
            <span className="w-px flex-1 bg-neutral-100 group-last:hidden" />
          </span>
          <p className="pb-md text-body-lg group-last:pb-0">
            <span className="text-neutral-400">{entry.action}</span>
            <span className="text-neutral-300">
              {`${BOOKING_COPY.historySeparator}${entry.who}${BOOKING_COPY.historySeparator}${entry.at}`}
            </span>
          </p>
        </li>
      ))}
    </ol>
  </section>
);
