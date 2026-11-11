import { ROUTES } from '@/shared/config';
import { CenteredCard, LinkButton } from '@/shared/ui';

import { NOT_FOUND_PAGE_COPY } from '../config/not-found-page-copy';

export const NotFoundPage = () => (
  <CenteredCard title={NOT_FOUND_PAGE_COPY.title}>
    <p className="text-body-md text-neutral-300">{NOT_FOUND_PAGE_COPY.text}</p>
    <LinkButton href={ROUTES.home} isFullWidth>
      {NOT_FOUND_PAGE_COPY.goHome}
    </LinkButton>
  </CenteredCard>
);
