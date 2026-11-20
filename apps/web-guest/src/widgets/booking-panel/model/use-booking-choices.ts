import type { ChoiceParams } from '../types/booking-panel-props';

import { useState } from 'react';

import { parseInitialGuests, parseInitialServiceIds } from '../lib/parse-choice-params';
import { toggleServiceId } from '../lib/toggle-service-id';

type UseBookingChoicesOptions = { capacity: number; choiceParams: ChoiceParams };

export const useBookingChoices = ({ capacity, choiceParams }: UseBookingChoicesOptions) => {
  const [guests, setGuests] = useState(() => parseInitialGuests(choiceParams, capacity));
  const [selectedIds, setSelectedIds] = useState(() => parseInitialServiceIds(choiceParams));

  const handleServiceToggle = (serviceId: string): void =>
    setSelectedIds((previous) => toggleServiceId(previous, serviceId));

  return {
    state: { guests, selectedIds },
    actions: { handleGuestsChange: setGuests, handleServiceToggle },
  };
};
