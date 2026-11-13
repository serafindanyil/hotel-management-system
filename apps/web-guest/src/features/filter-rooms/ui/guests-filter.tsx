import type { GuestsFilterProps } from '../types/filter-props';

import { NumberStepper } from '@/shared/ui';

import { FILTER_ROOMS_COPY } from '../config/filter-rooms-copy';
import { MAX_GUESTS, NO_GUESTS_FILTER } from '../config/filter-rooms-config';
import { FilterGroup } from './filter-group';

const formatGuests = (value: number): string =>
  value === NO_GUESTS_FILTER ? FILTER_ROOMS_COPY.guestsAny : String(value);

export const GuestsFilter = ({ value, onChange }: GuestsFilterProps) => (
  <FilterGroup title={FILTER_ROOMS_COPY.guestsTitle}>
    <NumberStepper
      label={FILTER_ROOMS_COPY.guestsTitle}
      stepLabels={{ decrease: FILTER_ROOMS_COPY.fewerGuests, increase: FILTER_ROOMS_COPY.moreGuests }}
      value={value ?? NO_GUESTS_FILTER}
      min={NO_GUESTS_FILTER}
      max={MAX_GUESTS}
      formatValue={formatGuests}
      onChange={(guests) => onChange(guests === NO_GUESTS_FILTER ? undefined : guests)}
    />
  </FilterGroup>
);
