import type { RoomDetailsPageProps } from '../types/room-details-page-props';

import { notFound } from 'next/navigation';

import { BookingPanel } from '@/widgets/booking-panel';

import { RoomFacts, RoomGallery, formatRoomTitle } from '@/entities/room';
import { ROUTES } from '@/shared/config';
import { Icon, TextLink } from '@/shared/ui';

import { fetchRoom } from '../api/fetch-room';
import { ROOM_DETAILS_PAGE_COPY as COPY } from '../config/room-details-page-copy';

export const RoomDetailsPage = async ({ roomId }: RoomDetailsPageProps) => {
  const room = await fetchRoom(roomId);
  if (!room) notFound();

  const title = formatRoomTitle(room.category, room.number);

  return (
    <main className="flex-1 pb-section-sm lg:pb-section">
      <nav
        aria-label={COPY.breadcrumbLabel}
        className="mx-auto flex max-w-container items-center gap-xs px-margin-sm pt-md pb-sm text-title-md lg:gap-sm lg:px-margin lg:pt-xl lg:pb-md"
      >
        <TextLink
          href={ROUTES.rooms}
          className="-ml-2.5 inline-flex min-h-touch-target items-center gap-xs rounded-sm px-2.5 text-title-md font-medium lg:-ml-3 lg:gap-sm lg:px-3 lg:hover:bg-secondary-100"
        >
          <Icon name="arrowBack" className="size-5 lg:size-[1.375rem]" />
          {COPY.rooms}
        </TextLink>
        <Icon name="chevronRight" className="size-5 shrink-0 text-neutral-300 lg:size-[1.375rem]" />
        <span aria-current="page" className="min-w-0 truncate text-neutral-300">
          {title}
        </span>
      </nav>
      <div className="mx-auto flex max-w-container flex-col items-stretch lg:flex-row lg:items-start lg:gap-gutter lg:px-margin">
        <div className="flex min-w-0 flex-col gap-lg lg:flex-1 lg:gap-2xl">
          <RoomGallery photos={room.photos} title={title} />
          <div className="px-margin-sm lg:px-0">
            <RoomFacts room={room} />
          </div>
        </div>
        <div className="px-margin-sm pt-lg lg:sticky lg:top-24 lg:w-booking-panel lg:shrink-0 lg:px-0 lg:pt-0">
          <BookingPanel roomId={roomId} title={title} nightlyPrice={room.nightlyPrice} />
        </div>
      </div>
    </main>
  );
};
