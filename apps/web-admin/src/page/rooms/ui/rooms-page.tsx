import Link from 'next/link';

import { RoomTable } from '@/modules/rooms';
import { ROUTES } from '@/shared/config';
import { Button } from '@/shared/ui';

import { ROOMS_PAGE_COPY } from '../config/rooms-page-copy';

export const RoomsPage = () => (
  <>
    <div className="flex items-center justify-between gap-4">
      <h1 className="text-2xl font-semibold">{ROOMS_PAGE_COPY.title}</h1>
      <Button asChild>
        <Link href={ROUTES.newRoom}>{ROOMS_PAGE_COPY.newRoom}</Link>
      </Button>
    </div>
    <RoomTable />
  </>
);
