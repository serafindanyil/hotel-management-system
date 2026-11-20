import type { NightlyPriceProps } from '../types/booking-panel-props';

import { Button, Skeleton } from '@/shared/ui';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';
import { BookingPanelShell } from './booking-panel-shell';
import { ExtrasSkeleton } from './extras-skeleton';
import { MobileBookingBar } from './mobile-booking-bar';
import { NightlyPrice } from './nightly-price';
import { PriceSkeleton } from './price-skeleton';

export const BookingPanelFallback = ({ nightlyPriceMinor }: NightlyPriceProps) => (
  <>
    <BookingPanelShell>
      <NightlyPrice nightlyPriceMinor={nightlyPriceMinor} />
      <Skeleton className="h-touch-target w-full" />
      <ExtrasSkeleton />
      <PriceSkeleton />
      <Button isFullWidth disabled>
        {BOOKING_PANEL_COPY.bookNow}
      </Button>
    </BookingPanelShell>
    <MobileBookingBar quote={null} nightlyPriceMinor={nightlyPriceMinor} hasExtras={false} />
  </>
);
