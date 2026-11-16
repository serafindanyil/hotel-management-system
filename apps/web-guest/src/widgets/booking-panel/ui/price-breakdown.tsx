import type { PriceBreakdownProps } from '../types/booking-panel-props';

import { formatMoney } from '@/shared/lib';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';

export const PriceBreakdown = ({ quote }: PriceBreakdownProps) => (
  <div aria-live="polite" className="flex flex-col gap-sm border-y border-neutral-100 py-md">
    <h3 className="text-title-md text-neutral-400">{BOOKING_PANEL_COPY.priceHeading}</h3>
    {quote ? (
      <>
        <div className="flex flex-col gap-xs text-body-sm text-neutral-400">
          {quote.lines.map((line) => (
            <div key={line.label} className="flex items-baseline justify-between gap-sm">
              <span>{`${line.label}: ${line.detail}`}</span>
              <span className="shrink-0 font-price text-price-md tabular-nums">
                {formatMoney(line.amountMinor)}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between gap-sm border-t border-neutral-100 pt-sm">
          <span className="text-label-md text-neutral-400">{BOOKING_PANEL_COPY.totalLabel}</span>
          <span className="font-price text-price-lg font-semibold tabular-nums text-primary-300">
            {formatMoney(quote.totalMinor)}
          </span>
        </div>
      </>
    ) : (
      <p className="text-body-sm text-neutral-300">{BOOKING_PANEL_COPY.chooseDates}</p>
    )}
  </div>
);
