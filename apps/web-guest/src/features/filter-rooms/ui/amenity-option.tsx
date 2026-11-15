import type { AmenityOptionProps } from '../types/filter-props';

import { AMENITY_ICONS, AMENITY_LABELS } from '@/entities/room';
import { Icon } from '@/shared/ui';

const LABEL_CLASSES = {
  panel: 'flex min-h-touch-target cursor-pointer items-center gap-sm text-body-md text-neutral-300',
  sheet:
    'flex min-h-touch-target cursor-pointer items-center justify-between gap-sm rounded-sm border border-neutral-100 px-3 text-body-md text-neutral-400',
} as const;

const INPUT_CLASSES = {
  panel: '',
  sheet: 'order-last',
} as const;

export const AmenityOption = ({ amenity, isChecked, layout, onToggle }: AmenityOptionProps) => (
  <label className={LABEL_CLASSES[layout]}>
    <input
      type="checkbox"
      checked={isChecked}
      onChange={onToggle}
      className={`size-5 shrink-0 cursor-pointer accent-primary-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 ${INPUT_CLASSES[layout]}`}
    />
    <span className="inline-flex items-center gap-sm">
      <Icon name={AMENITY_ICONS[amenity]} className="size-[1.125rem] text-primary-300" />
      {AMENITY_LABELS[amenity]}
    </span>
  </label>
);
