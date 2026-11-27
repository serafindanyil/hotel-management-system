'use client';

import type { FrontDeskBoardProps } from '../types/front-desk-ui-props';

import { PageHeader } from '@/shared/ui';

import { useFrontDesk } from '../model/use-front-desk';
import { FrontDeskContent } from './front-desk-content';
import { FrontDeskDateField } from './front-desk-date-field';

export const FrontDeskBoard = ({ heading }: FrontDeskBoardProps) => {
  const { state, actions } = useFrontDesk();

  return (
    <>
      <PageHeader
        {...heading}
        actions={<FrontDeskDateField date={state.date} onChange={actions.changeDate} />}
      />
      <FrontDeskContent status={state.status} lists={state.lists} onRetry={actions.retry} />
    </>
  );
};
