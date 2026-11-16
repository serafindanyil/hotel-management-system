import type { FormEvent } from 'react';

import type { PriceFilterProps } from '../types/filter-props';

import { FieldMessage, TextField } from '@/shared/ui';

import { FILTER_ROOMS_COPY } from '../config/filter-rooms-copy';
import { usePriceDrafts } from '../model/use-price-drafts';
import { FilterGroup } from './filter-group';

const PRICE_LABEL_CLASS = 'text-body-sm text-neutral-300';

export const PriceFilter = ({ minPrice, maxPrice, hasRangeError, onCommit }: PriceFilterProps) => {
  const { state, actions } = usePriceDrafts({ minPrice, maxPrice, onCommit });

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    actions.commit();
  };

  return (
    <FilterGroup title={FILTER_ROOMS_COPY.priceTitle}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-sm">
        <div className="grid grid-cols-2 gap-sm">
          <TextField
            label={FILTER_ROOMS_COPY.priceMin}
            labelClassName={PRICE_LABEL_CLASS}
            isMessageReserved={false}
            inputMode="numeric"
            autoComplete="off"
            value={state.drafts.min}
            placeholder={FILTER_ROOMS_COPY.priceSuffix}
            aria-invalid={hasRangeError}
            onChange={(event) => actions.setMin(event.target.value)}
            onBlur={actions.commit}
          />
          <TextField
            label={FILTER_ROOMS_COPY.priceMax}
            labelClassName={PRICE_LABEL_CLASS}
            isMessageReserved={false}
            inputMode="numeric"
            autoComplete="off"
            value={state.drafts.max}
            placeholder={FILTER_ROOMS_COPY.priceSuffix}
            aria-invalid={hasRangeError}
            onChange={(event) => actions.setMax(event.target.value)}
            onBlur={actions.commit}
          />
        </div>
        <FieldMessage>{hasRangeError && FILTER_ROOMS_COPY.priceRangeError}</FieldMessage>
        <button type="submit" className="sr-only" tabIndex={-1}>
          {FILTER_ROOMS_COPY.priceApply}
        </button>
      </form>
    </FilterGroup>
  );
};
