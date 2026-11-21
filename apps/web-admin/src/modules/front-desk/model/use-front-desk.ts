import { useQuery } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';

import { isDateInput, parseDateParam } from '@/shared/lib';

import { FRONT_DESK_DATE_PARAM } from '../config/front-desk-rules';
import { buildFrontDeskRoute } from '../lib/front-desk-date';
import { frontDeskQueryOptions } from './front-desk-queries';

export const useFrontDesk = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedDate = parseDateParam(searchParams.get(FRONT_DESK_DATE_PARAM));
  const query = useQuery(frontDeskQueryOptions(requestedDate));

  const handleRetry = (): void => {
    void query.refetch();
  };

  const handleChangeDate = (date: string): void => {
    if (!isDateInput(date)) return;
    router.replace(buildFrontDeskRoute(date));
  };

  return {
    state: {
      status: query.status,
      date: requestedDate ?? query.data?.date ?? '',
      lists: query.data,
    },
    actions: { retry: handleRetry, changeDate: handleChangeDate },
  };
};
