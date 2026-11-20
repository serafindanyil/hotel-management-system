import type { QuoteLinesProps } from '../types/booking-panel-props';

import { formatMoney } from '@/shared/lib';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';
import { buildQuoteLineDetail } from '../lib/build-quote-line-detail';

export const QuoteLines = ({ quote }: QuoteLinesProps) => (
  <>
    <div className="flex flex-col gap-xs text-body-sm text-neutral-400">
      {quote.lines.map((line) => (
        <div
          key={line.serviceId ?? line.kind}
          className="flex items-baseline justify-between gap-sm"
        >
          <span>{`${line.name}: ${buildQuoteLineDetail(line)}`}</span>
          <span className="shrink-0 font-price text-price-md tabular-nums">
            {formatMoney(line.amount.amountMinor)}
          </span>
        </div>
      ))}
    </div>
    <div className="flex items-center justify-between gap-sm border-t border-neutral-100 pt-sm">
      <span className="text-label-md text-neutral-400">{BOOKING_PANEL_COPY.totalLabel}</span>
      <span className="font-price text-price-lg font-semibold tabular-nums text-primary-300">
        {formatMoney(quote.total.amountMinor)}
      </span>
    </div>
  </>
);
