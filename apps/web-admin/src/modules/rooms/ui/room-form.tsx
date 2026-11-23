'use client';

import type { FormEvent } from 'react';
import type { RoomFormProps } from '../types/room-ui-props';

import { resolveFieldError, useFieldControl } from '@/shared/lib';
import { Button, Field, FieldErrorSlot, FieldLabel, Input } from '@/shared/ui';

import { ROOM_FORM_COPY } from '../config/room-copy';
import { useRoomForm } from '../model/use-room-form';
import { RoomAmenitiesField } from './room-amenities-field';
import { RoomCategoryField } from './room-category-field';
import { RoomDescriptionField } from './room-description-field';

const TEXT_FIELDS = [
  { name: 'number', label: ROOM_FORM_COPY.number, inputMode: 'text' },
  { name: 'priceUah', label: ROOM_FORM_COPY.price, inputMode: 'decimal' },
  { name: 'capacity', label: ROOM_FORM_COPY.capacity, inputMode: 'numeric' },
  { name: 'beds', label: ROOM_FORM_COPY.beds, inputMode: 'numeric' },
] as const;

export const RoomForm = ({ room }: RoomFormProps) => {
  const { form, state, actions } = useRoomForm({ room });
  const getFieldControl = useFieldControl();
  const submitLabel = state.isEdit ? ROOM_FORM_COPY.save : ROOM_FORM_COPY.create;
  const busyLabel = state.isEdit ? ROOM_FORM_COPY.saving : ROOM_FORM_COPY.creating;

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    actions.submit();
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="grid max-w-xl gap-1">
      {TEXT_FIELDS.map(({ name, label, inputMode }) => (
        <form.Field key={name} name={name}>
          {(field) => {
            const error = state.fieldErrors[name] ?? resolveFieldError(field.state.meta);
            const { id, errorId, control } = getFieldControl(name, { error, isRequired: true });

            return (
              <Field data-invalid={Boolean(error)} className="gap-2">
                <FieldLabel htmlFor={id} required>
                  {label}
                </FieldLabel>
                <Input
                  {...control}
                  inputMode={inputMode}
                  name={field.name}
                  value={field.state.value}
                  onChange={(event) => {
                    actions.changeField(name);
                    field.handleChange(event.target.value);
                  }}
                  onBlur={field.handleBlur}
                />
                <FieldErrorSlot id={errorId} message={error} />
              </Field>
            );
          }}
        </form.Field>
      ))}
      <form.Field name="category">
        {(field) => (
          <RoomCategoryField
            value={field.state.value}
            error={state.fieldErrors.category ?? resolveFieldError(field.state.meta)}
            isRequired
            onChange={(value) => {
              actions.changeField('category');
              field.handleChange(value);
            }}
          />
        )}
      </form.Field>
      <form.Field name="amenities">
        {(field) => (
          <RoomAmenitiesField
            value={field.state.value}
            error={state.fieldErrors.amenities ?? resolveFieldError(field.state.meta)}
            onChange={(value) => {
              actions.changeField('amenities');
              field.handleChange(value);
            }}
          />
        )}
      </form.Field>
      <form.Field name="description">
        {(field) => (
          <RoomDescriptionField
            value={field.state.value}
            error={state.fieldErrors.description ?? resolveFieldError(field.state.meta)}
            isRequired
            onChange={(value) => {
              actions.changeField('description');
              field.handleChange(value);
            }}
            onBlur={field.handleBlur}
          />
        )}
      </form.Field>
      <div className="mt-3">
        <Button type="submit" disabled={state.isSubmitDisabled}>
          {state.isSubmitting ? busyLabel : submitLabel}
        </Button>
      </div>
    </form>
  );
};
