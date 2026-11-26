import Link from 'next/link';

import { RoomTable } from '@/modules/rooms';
import { ROUTES } from '@/shared/config';
import { Button, Card, CardContent, PageHeader } from '@/shared/ui';

import { ROOMS_PAGE_COPY } from '../config/rooms-page-copy';

export const RoomsPage = () => (
  <>
    <PageHeader
      title={ROOMS_PAGE_COPY.title}
      description={ROOMS_PAGE_COPY.description}
      actions={
        <Button asChild>
          <Link href={ROUTES.newRoom}>{ROOMS_PAGE_COPY.newRoom}</Link>
        </Button>
      }
    />
    <Card>
      <CardContent>
        <RoomTable />
      </CardContent>
    </Card>
  </>
);
