import { useState } from 'react';

import { INTEGER_PATTERN, MAX_PRICE_UAH } from '../config/filter-rooms-config';

type PriceValues = { minPrice?: number; maxPrice?: number };
type PriceDrafts = { min: string; max: string };
type PriceDraftsOptions = PriceValues & { onCommit: (values: PriceValues) => void };

const toDraft = (value: number | undefined): string => (value === undefined ? '' : String(value));

const toDrafts = ({ minPrice, maxPrice }: PriceValues): PriceDrafts => ({
  min: toDraft(minPrice),
  max: toDraft(maxPrice),
});

const parseDraft = (draft: string): number | undefined => {
  const trimmed = draft.trim();
  if (!INTEGER_PATTERN.test(trimmed)) return undefined;
  const parsed = Number(trimmed);
  return parsed <= MAX_PRICE_UAH ? parsed : undefined;
};

export const usePriceDrafts = ({ minPrice, maxPrice, onCommit }: PriceDraftsOptions) => {
  const [drafts, setDrafts] = useState(() => toDrafts({ minPrice, maxPrice }));
  const [synced, setSynced] = useState({ minPrice, maxPrice });

  if (synced.minPrice !== minPrice || synced.maxPrice !== maxPrice) {
    setSynced({ minPrice, maxPrice });
    setDrafts(toDrafts({ minPrice, maxPrice }));
  }

  const setMin = (min: string): void => setDrafts((current) => ({ ...current, min }));
  const setMax = (max: string): void => setDrafts((current) => ({ ...current, max }));
  const commit = (): void => {
    const next = { minPrice: parseDraft(drafts.min), maxPrice: parseDraft(drafts.max) };
    if (next.minPrice === minPrice && next.maxPrice === maxPrice) {
      setDrafts(toDrafts(next));
      return;
    }
    onCommit(next);
  };

  return { state: { drafts }, actions: { setMin, setMax, commit } };
};
