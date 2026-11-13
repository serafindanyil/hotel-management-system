'use client';

import type { CategoryFilterProps } from '../types/filter-props';

import { useId } from 'react';

import { ROOM_CATEGORIES, ROOM_CATEGORY_LABELS } from '@/entities/room';

import { FILTER_ROOMS_COPY } from '../config/filter-rooms-copy';
import { CategoryOption } from './category-option';
import { FilterGroup } from './filter-group';

const GROUP_CLASSES = {
  panel: 'flex flex-col',
  sheet: 'grid grid-cols-2 gap-sm',
} as const;

export const CategoryFilter = ({ layout, value, onChange }: CategoryFilterProps) => {
  const name = useId();

  return (
    <FilterGroup title={FILTER_ROOMS_COPY.categoryTitle}>
      <div className={GROUP_CLASSES[layout]}>
        <CategoryOption
          name={name}
          label={FILTER_ROOMS_COPY.categoryAll}
          isChecked={value === undefined}
          layout={layout}
          onSelect={() => onChange(undefined)}
        />
        {ROOM_CATEGORIES.map((category) => (
          <CategoryOption
            key={category}
            name={name}
            label={ROOM_CATEGORY_LABELS[category]}
            isChecked={value === category}
            layout={layout}
            onSelect={() => onChange(category)}
          />
        ))}
      </div>
    </FilterGroup>
  );
};
