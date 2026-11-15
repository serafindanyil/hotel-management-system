import Image from 'next/image';

import { ROUTES } from '@/shared/config';
import { LinkButton, StatusPage } from '@/shared/ui';

import { NOT_FOUND_ILLUSTRATION, NOT_FOUND_PAGE_COPY } from '../config/not-found-page-copy';

export const NotFoundPage = () => (
  <StatusPage
    title={NOT_FOUND_PAGE_COPY.title}
    text={NOT_FOUND_PAGE_COPY.text}
    illustration={
      <Image
        src={NOT_FOUND_ILLUSTRATION.src}
        alt=""
        width={NOT_FOUND_ILLUSTRATION.width}
        height={NOT_FOUND_ILLUSTRATION.height}
        unoptimized
        className="block h-auto w-full"
      />
    }
  >
    <LinkButton href={ROUTES.home}>{NOT_FOUND_PAGE_COPY.goHome}</LinkButton>
    <LinkButton
      href={ROUTES.rooms}
      variant="secondary"
      className="border border-primary-400"
    >
      {NOT_FOUND_PAGE_COPY.browseRooms}
    </LinkButton>
  </StatusPage>
);
