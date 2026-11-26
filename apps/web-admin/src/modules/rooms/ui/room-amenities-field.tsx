'use client';

import type { RoomAmenitiesFieldProps } from '../types/room-ui-props';

import { useFieldControl } from '@/shared/lib';
import { Checkbox, FieldErrorSlot, Label } from '@/shared/ui';

import { ROOM_FORM_COPY } from '../config/room-copy';
import { AMENITIES, AMENITY_LABELS } from '../config/room-labels';
import { sortAmenities } from '../lib/room-form-values';

export const RoomAmenitiesField = ({ value, error, onChange }: RoomAmenitiesFieldProps) => {
  const getFieldControl = useFieldControl();
  const { errorId } = getFieldControl('amenities', { error });

  const handleToggle = (amenity: (typeof AMENITIES)[number], checked: boolean): void => {
    const others = value.filter((item) => item !== amenity);
    onChange(sortAmenities(checked ? [...others, amenity] : others));
  };

  return (
    <fieldset className="grid gap-2" aria-describedby={error ? errorId : undefined}>
      <legend className="mb-2 text-sm font-medium">{ROOM_FORM_COPY.amenities}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {AMENITIES.map((amenity) => (
          <Label key={amenity} className="flex items-center gap-2 font-normal">
            <Checkbox
              checked={value.includes(amenity)}
              onCheckedChange={(checked) => handleToggle(amenity, checked === true)}
            />
            {AMENITY_LABELS[amenity]}
          </Label>
        ))}
      </div>
      <FieldErrorSlot id={errorId} message={error} />
    </fieldset>
  );
};
