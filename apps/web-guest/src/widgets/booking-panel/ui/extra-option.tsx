import type { ExtraOptionProps } from '../types/booking-panel-props';

import { buildExtraPriceLabel } from '../lib/build-extra-price-label';

export const ExtraOption = ({ extra, isSelected, onToggle }: ExtraOptionProps) => (
  <label className="flex cursor-pointer items-center justify-between gap-sm py-xs text-body-sm text-neutral-400">
    <span className="inline-flex items-center gap-sm">
      <input type="checkbox" checked={isSelected} onChange={onToggle} className="size-4 accent-primary-300" />
      <span>{extra.label}</span>
    </span>
    <span className="shrink-0 rounded-full border border-neutral-200 bg-surface-100 px-2.5 py-px text-label-sm tabular-nums text-neutral-300">
      {buildExtraPriceLabel(extra)}
    </span>
  </label>
);
