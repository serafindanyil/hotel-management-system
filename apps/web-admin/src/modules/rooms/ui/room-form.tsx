'use client';

import type { FormEvent } from 'react';
import type { RoomFormProps } from '../types/room-ui-props';

import { resolveFieldError } from '@/shared/lib';
import { Alert, AlertDescription, Button, TextField } from '@/shared/ui';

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
  const submitLabel = state.isEdit ? ROOM_FORM_COPY.save : ROOM_FORM_COPY.create;
  const busyLabel = state.isEdit ? ROOM_FORM_COPY.saving : ROOM_FORM_COPY.creating;

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    actions.submit();
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="grid max-w-xl gap-4">
      {state.message && (
        <Alert variant="destructive">
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}
      {TEXT_FIELDS.map(({ name, label, inputMode }) => (
        <form.Field key={name} name={name}>
          {(field) => (
            <TextField
              label={label}
              inputMode={inputMode}
              name={field.name}
              value={field.state.value}
              onChange={(event) => {
                actions.changeField(name);
                field.handleChange(event.target.value);
              }}
              onBlur={field.handleBlur}
              error={state.fieldErrors[name] ?? resolveFieldError(field.state.meta)}
            />
          )}
        </form.Field>
      ))}
      <form.Field name="category">
        {(field) => (
          <RoomCategoryField
            value={field.state.value}
            error={state.fieldErrors.category}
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
            error={state.fieldErrors.amenities}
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
            error={state.fieldErrors.description}
            onChange={(value) => {
              actions.changeField('description');
              field.handleChange(value);
            }}
            onBlur={field.handleBlur}
          />
        )}
      </form.Field>
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={state.isSubmitting}>
          {state.isSubmitting ? busyLabel : submitLabel}
        </Button>
        {state.isSaved && (
          <span role="status" className="text-sm text-muted-foreground">
            {ROOM_FORM_COPY.saved}
          </span>
        )}
      </div>
    </form>
  );
};
