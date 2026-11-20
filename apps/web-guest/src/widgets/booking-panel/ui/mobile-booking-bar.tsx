import type { MobileBookingBarProps } from '../types/booking-panel-props';

import { LinkButton } from '@/shared/ui';

import { BOOKING_PANEL_COPY, BOOKING_PANEL_ID } from '../config/booking-panel-copy';
import { buildMobileBarTexts } from '../lib/build-mobile-bar-texts';

export const MobileBookingBar = ({
  quote,
  nightlyPriceMinor,
  hasExtras,
}: MobileBookingBarProps) => {
  const texts = buildMobileBarTexts(quote, nightlyPriceMinor, hasExtras);
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-between gap-md border-t border-neutral-100 bg-surface-100 px-margin-sm py-3 shadow-date-picker lg:hidden">
      <div className="flex min-w-0 flex-col">
        <span className="font-price text-price-md font-semibold tabular-nums text-neutral-400">
          {texts.price}
        </span>
        {texts.caption && <span className="text-label-sm text-neutral-300">{texts.caption}</span>}
      </div>
      <LinkButton href={`#${BOOKING_PANEL_ID}`} className="px-6">
        {BOOKING_PANEL_COPY.mobileBook}
      </LinkButton>
    </div>
  );
};
