'use client';

import { useFrontDesk } from '../model/use-front-desk';
import { FrontDeskContent } from './front-desk-content';
import { FrontDeskDateField } from './front-desk-date-field';

export const FrontDeskBoard = () => {
  const { state, actions } = useFrontDesk();

  return (
    <div className="grid gap-4">
      <FrontDeskDateField date={state.date} onChange={actions.changeDate} />
      <FrontDeskContent status={state.status} lists={state.lists} onRetry={actions.retry} />
    </div>
  );
};
