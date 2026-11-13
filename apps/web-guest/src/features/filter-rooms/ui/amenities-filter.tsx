import type { AmenitiesFilterProps } from '../types/filter-props';

import { AMENITIES } from '@/entities/room';

import { FILTER_ROOMS_COPY } from '../config/filter-rooms-copy';
import { AmenityOption } from './amenity-option';
import { FilterGroup } from './filter-group';

export const AmenitiesFilter = ({ layout, selected, onToggle }: AmenitiesFilterProps) => (
  <FilterGroup title={FILTER_ROOMS_COPY.amenitiesTitle}>
    <div className={layout === 'sheet' ? 'flex flex-col gap-xs' : 'flex flex-col'}>
      {AMENITIES.map((amenity) => (
        <AmenityOption
          key={amenity}
          amenity={amenity}
          isChecked={selected.includes(amenity)}
          layout={layout}
          onToggle={() => onToggle(amenity)}
        />
      ))}
    </div>
  </FilterGroup>
);
