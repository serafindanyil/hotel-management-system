import { ROUTES } from '@/shared/config';
import { LinkButton, StatusPage } from '@/shared/ui';

import { ROOM_DETAILS_PAGE_COPY as COPY } from '../config/room-details-page-copy';

export const RoomNotAvailablePage = () => (
  <StatusPage title={COPY.notAvailableTitle} text={COPY.notAvailableText}>
    <LinkButton href={ROUTES.rooms}>{COPY.seeOtherRooms}</LinkButton>
    <LinkButton
      href={ROUTES.home}
      variant="secondary"
      className="border border-primary-400"
    >
      {COPY.goHome}
    </LinkButton>
  </StatusPage>
);
