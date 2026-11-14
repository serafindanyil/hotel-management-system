import type { RoomPageFrameProps } from '../types/edit-room-page-props';

import Link from 'next/link';

import { ROUTES } from '@/shared/config';

import { EDIT_ROOM_PAGE_COPY } from '../config/edit-room-page-copy';

export const RoomPageFrame = ({ title, children }: RoomPageFrameProps) => (
  <>
    <div className="grid gap-2">
      <Link href={ROUTES.rooms} className="text-sm text-muted-foreground hover:text-foreground">
        {EDIT_ROOM_PAGE_COPY.backToRooms}
      </Link>
      <h1 className="text-2xl font-semibold">{title}</h1>
    </div>
    {children}
  </>
);
