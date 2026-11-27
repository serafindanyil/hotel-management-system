import { Suspense } from 'react';

import { FRONT_DESK_COPY, FrontDeskBoard } from '@/modules/front-desk';
import { LoadingState, PageHeader } from '@/shared/ui';

import { FRONT_DESK_PAGE_COPY } from '../config/front-desk-page-copy';

const FRONT_DESK_HEADING = {
  title: FRONT_DESK_PAGE_COPY.title,
  description: FRONT_DESK_PAGE_COPY.description,
};

export const FrontDeskPage = () => (
  <Suspense
    fallback={
      <>
        <PageHeader {...FRONT_DESK_HEADING} />
        <LoadingState label={FRONT_DESK_COPY.loading} />
      </>
    }
  >
    <FrontDeskBoard heading={FRONT_DESK_HEADING} />
  </Suspense>
);
