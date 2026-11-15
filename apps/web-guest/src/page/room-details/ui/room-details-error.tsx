'use client';

import type { RoomDetailsErrorProps } from '../types/room-details-page-props';

import { ROUTES } from '@/shared/config';
import { useRetryRender } from '@/shared/lib';
import { Button, CenteredCard, LinkButton } from '@/shared/ui';

import { ROOM_DETAILS_PAGE_COPY as COPY } from '../config/room-details-page-copy';

export const RoomDetailsError = ({ reset }: RoomDetailsErrorProps) => {
  const handleRetry = useRetryRender(reset);

  return (
    <CenteredCard title={COPY.errorTitle}>
      <p className="text-body-md text-neutral-300">{COPY.errorText}</p>
      <Button isFullWidth onClick={handleRetry}>
        {COPY.tryAgain}
      </Button>
      <LinkButton href={ROUTES.rooms} variant="secondary" isFullWidth>
        {COPY.seeOtherRooms}
      </LinkButton>
    </CenteredCard>
  );
};
