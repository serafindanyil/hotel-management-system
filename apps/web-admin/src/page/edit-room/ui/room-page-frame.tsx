import Link from 'next/link';

import type { RoomPageFrameProps } from '../types/edit-room-page-props';

import { ArrowLeftIcon } from 'lucide-react';

import { ROUTES } from '@/shared/config';
import { Button, PageHeader } from '@/shared/ui';

import { EDIT_ROOM_PAGE_COPY } from '../config/edit-room-page-copy';

export const RoomPageFrame = ({ title, description, children }: RoomPageFrameProps) => (
  <>
    <PageHeader
      title={title}
      description={description}
      actions={
        <Button asChild variant="outline">
          <Link href={ROUTES.rooms}>
            <ArrowLeftIcon />
            {EDIT_ROOM_PAGE_COPY.backToRooms}
          </Link>
        </Button>
      }
    />
    {children}
  </>
);
