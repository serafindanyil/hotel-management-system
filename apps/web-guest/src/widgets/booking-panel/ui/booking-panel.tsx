import type { BookingPanelProps } from '../types/booking-panel-props';

import { Suspense } from 'react';

import { BookingPanelContent } from './booking-panel-content';
import { BookingPanelFallback } from './booking-panel-fallback';

export const BookingPanel = (props: BookingPanelProps) => (
  <Suspense fallback={<BookingPanelFallback nightlyPriceMinor={props.nightlyPrice.amountMinor} />}>
    <BookingPanelContent {...props} />
  </Suspense>
);
