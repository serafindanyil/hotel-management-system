import type { RoomPricePanelProps } from '../types/room-details-page-props';

import { Icon, Price } from '@/shared/ui';

import { ROOM_DETAILS_PAGE_COPY } from '../config/room-details-page-copy';
import { CancellationNote } from './cancellation-note';

export const RoomPricePanel = ({ nightlyPrice }: RoomPricePanelProps) => (
  <aside className="flex flex-col gap-md border border-neutral-100 bg-surface-100 p-lg">
    <Price
      amountMinor={nightlyPrice.amountMinor}
      isPerNight
      className="text-headline-md text-neutral-400 tabular-nums"
    />
    <div className="flex items-start gap-xs border-t border-neutral-100 pt-md text-label-sm text-neutral-300">
      <Icon name="info" className="mt-0.5 size-4 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p>{ROOM_DETAILS_PAGE_COPY.noPayment}</p>
        <CancellationNote />
      </div>
    </div>
  </aside>
);
