import Link from 'next/link';

import type { RoomCardProps } from '../types/room-card-props';

import { ROUTES } from '@/shared/config';
import { Badge, Icon, Price, RoomPhoto } from '@/shared/ui';

import { ROOM_CARD_COPY } from '../config/room-card-copy';
import { AMENITY_ICONS } from '../config/amenity-icons';
import { AMENITY_LABELS, ROOM_CATEGORY_LABELS } from '../config/room-labels';
import {
  formatBedCount,
  formatGuestCapacity,
  formatRoomTitle,
  splitCardAmenities,
} from '../lib/format-room-facts';

const PHOTO_SIZES = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw';
const AMENITY_CHIP_CLASS =
  'inline-flex items-center gap-1 rounded-full border border-neutral-200/40 bg-surface-100 px-2.5 py-px text-label-sm text-neutral-300';

export const RoomCard = ({ room }: RoomCardProps) => {
  const title = formatRoomTitle(room.category, room.number);
  const { visible, hiddenCount } = splitCardAmenities(room.amenities);

  return (
    <Link
      href={`${ROUTES.rooms}/${room.id}`}
      className="flex h-full flex-col border border-neutral-100 bg-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300"
    >
      <RoomPhoto src={room.firstPhoto?.url} alt={title} sizes={PHOTO_SIZES} />
      <div className="flex flex-1 flex-col justify-between gap-md p-lg">
        <div className="flex flex-col gap-sm">
          <Badge className="self-start">{ROOM_CATEGORY_LABELS[room.category]}</Badge>
          <h2 className="text-title-md font-medium text-neutral-400">{title}</h2>
          <p className="inline-flex items-center gap-sm text-body-md text-neutral-300 lg:text-body-lg lg:font-medium lg:text-neutral-400">
            <Icon name="bed" className="size-5 shrink-0 text-primary-300" />
            {formatBedCount(room.beds)} · {formatGuestCapacity(room.capacity)}
          </p>
          <ul className="flex flex-wrap gap-sm border-t border-neutral-100 pt-md text-label-sm text-neutral-300 lg:pt-sm">
            {visible.map((amenity) => (
              <li key={amenity} className={AMENITY_CHIP_CLASS}>
                <Icon name={AMENITY_ICONS[amenity]} className="size-4 text-primary-300" />
                {AMENITY_LABELS[amenity]}
              </li>
            ))}
            {hiddenCount > 0 && (
              <li className={AMENITY_CHIP_CLASS}>{`+${hiddenCount} ${ROOM_CARD_COPY.more}`}</li>
            )}
          </ul>
        </div>
        <div className="flex items-baseline justify-between gap-sm">
          <Price
            amountMinor={room.nightlyPrice.amountMinor}
            isPerNight
            className="text-body-lg font-medium text-primary-300 tabular-nums"
          />
          <span className="text-label-md text-primary-400">{ROOM_CARD_COPY.viewRoom}</span>
        </div>
      </div>
    </Link>
  );
};
