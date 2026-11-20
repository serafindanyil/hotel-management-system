import { Suspense } from 'react';

import { FRONT_DESK_COPY, FrontDeskBoard } from '@/modules/front-desk';
import { LoadingState } from '@/shared/ui';

import { FRONT_DESK_PAGE_COPY } from '../config/front-desk-page-copy';

export const FrontDeskPage = () => (
  <>
    <h1 className="text-2xl font-semibold">{FRONT_DESK_PAGE_COPY.title}</h1>
    <Suspense fallback={<LoadingState label={FRONT_DESK_COPY.loading} />}>
      <FrontDeskBoard />
    </Suspense>
  </>
);
