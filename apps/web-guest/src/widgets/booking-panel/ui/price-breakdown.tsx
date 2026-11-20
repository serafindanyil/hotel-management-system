import type { ReactNode } from 'react';

import type { PriceBreakdownProps } from '../types/booking-panel-props';

import { cn } from '@/shared/lib';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';
import { PanelError } from './panel-error';
import { PriceSkeleton } from './price-skeleton';
import { QuoteLines } from './quote-lines';

const renderContent = ({ state, canBook, onRetry }: PriceBreakdownProps): ReactNode => {
  if (state.quote) return <QuoteLines quote={state.quote} />;
  if (state.isLoading) return <PriceSkeleton />;
  if (state.isError)
    return <PanelError message={BOOKING_PANEL_COPY.quoteError} onRetry={onRetry} />;
  return (
    <p className="text-body-sm text-neutral-300">
      {canBook ? BOOKING_PANEL_COPY.fixChoices : BOOKING_PANEL_COPY.chooseDates}
    </p>
  );
};

export const PriceBreakdown = (props: PriceBreakdownProps) => (
  <div
    aria-live="polite"
    aria-busy={props.state.isUpdating}
    className="flex flex-col gap-sm border-y border-neutral-100 py-md"
  >
    <div className="flex items-baseline justify-between gap-sm">
      <h3 className="text-title-md text-neutral-400">{BOOKING_PANEL_COPY.priceHeading}</h3>
      <span className="min-h-field-message text-label-sm text-neutral-300">
        {props.state.isUpdating ? BOOKING_PANEL_COPY.updating : ''}
      </span>
    </div>
    <div className={cn('flex flex-col gap-sm', props.state.isUpdating && 'opacity-60')}>
      {renderContent(props)}
    </div>
  </div>
);
