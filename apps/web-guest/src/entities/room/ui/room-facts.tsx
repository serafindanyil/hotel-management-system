import type { RoomFactsProps } from '../types/room-facts-props';

import { Badge, Icon } from '@/shared/ui';

import { AMENITY_ICONS } from '../config/amenity-icons';
import { ROOM_FACTS_COPY } from '../config/room-facts-copy';
import { AMENITY_LABELS, ROOM_CATEGORY_LABELS } from '../config/room-labels';
import { formatBedCount, formatGuestCapacity, formatRoomTitle } from '../lib/format-room-facts';

const SECTION_TITLE_CLASS = 'text-headline-md-sm font-light text-neutral-400 lg:text-headline-md lg:font-light';

export const RoomFacts = ({ room }: RoomFactsProps) => (
  <div className="flex flex-col gap-lg">
    <div className="flex flex-col items-start gap-sm border-b border-neutral-100 pb-md lg:gap-md">
      <Badge>{ROOM_CATEGORY_LABELS[room.category]}</Badge>
      <h1 className="text-headline-md font-medium text-neutral-400 lg:text-headline-lg lg:font-medium">
        {formatRoomTitle(room.category, room.number)}
      </h1>
      <p className="flex flex-wrap items-center gap-x-md gap-y-xs text-body-lg font-medium text-neutral-400">
        <span className="inline-flex items-center gap-sm">
          <Icon name="bed" className="size-[1.375rem] text-primary-300" />
          {formatBedCount(room.beds)}
        </span>
        <span aria-hidden className="text-neutral-200">
          ·
        </span>
        <span className="inline-flex items-center gap-sm">
          <Icon name="guests" className="size-[1.375rem] text-primary-300" />
          {formatGuestCapacity(room.capacity)}
        </span>
      </p>
    </div>
    {room.amenities.length > 0 && (
      <section className="flex flex-col gap-md lg:gap-lg">
        <h2 className={SECTION_TITLE_CLASS}>{ROOM_FACTS_COPY.amenities}</h2>
        <ul className="grid grid-cols-2 gap-md text-body-sm text-neutral-400 lg:grid-cols-3 lg:gap-x-lg lg:text-body-md">
          {room.amenities.map((amenity) => (
            <li key={amenity} className="flex items-center gap-sm lg:gap-md">
              <Icon
                name={AMENITY_ICONS[amenity]}
                className="size-[1.375rem] shrink-0 text-primary-300 lg:size-6"
              />
              {AMENITY_LABELS[amenity]}
            </li>
          ))}
        </ul>
      </section>
    )}
    <section className="flex flex-col gap-md">
      <h2 className={SECTION_TITLE_CLASS}>{ROOM_FACTS_COPY.about}</h2>
      <p className="text-body-md whitespace-pre-line text-neutral-400">{room.description}</p>
    </section>
  </div>
);
