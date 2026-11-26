'use client';

import type { FormEvent } from 'react';
import type { RoomFormProps } from '../types/room-ui-props';

import { resolveFieldError } from '@/shared/lib';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  FieldSet,
  SaveButton,
  SelectField,
  TextField,
} from '@/shared/ui';

import { ROOM_FORM_COPY } from '../config/room-copy';
import { ROOM_CATEGORY_OPTIONS } from '../config/room-labels';
import { useRoomForm } from '../model/use-room-form';
import { RoomAmenitiesField } from './room-amenities-field';
import { RoomDescriptionField } from './room-description-field';

const TEXT_FIELDS = [
  { name: 'number', label: ROOM_FORM_COPY.number, inputMode: 'text' },
  { name: 'priceUah', label: ROOM_FORM_COPY.price, inputMode: 'decimal' },
  { name: 'capacity', label: ROOM_FORM_COPY.capacity, inputMode: 'numeric' },
  { name: 'beds', label: ROOM_FORM_COPY.beds, inputMode: 'numeric' },
] as const;

export const RoomForm = ({ room }: RoomFormProps) => {
  const { form, state, actions } = useRoomForm({ room });

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    actions.submit();
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>{ROOM_FORM_COPY.formTitle}</CardTitle>
          <CardDescription>{ROOM_FORM_COPY.formDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldSet disabled={state.isSubmitting} className="min-w-0 gap-1">
            {TEXT_FIELDS.map(({ name, label, inputMode }) => (
              <form.Field key={name} name={name}>
                {(field) => (
                  <TextField
                    label={label}
                    isRequired
                    inputMode={inputMode}
                    name={field.name}
                    value={field.state.value}
                    error={state.fieldErrors[name] ?? resolveFieldError(field.state.meta)}
                    onChange={actions.changeField(name, field.handleChange)}
                    onBlur={field.handleBlur}
                  />
                )}
              </form.Field>
            ))}
            <form.Field name="category">
              {(field) => (
                <SelectField
                  label={ROOM_FORM_COPY.category}
                  options={ROOM_CATEGORY_OPTIONS}
                  value={field.state.value}
                  error={state.fieldErrors.category ?? resolveFieldError(field.state.meta)}
                  isRequired
                  onChange={actions.changeField('category', field.handleChange)}
                />
              )}
            </form.Field>
            <form.Field name="amenities">
              {(field) => (
                <RoomAmenitiesField
                  value={field.state.value}
                  error={state.fieldErrors.amenities ?? resolveFieldError(field.state.meta)}
                  onChange={actions.changeField('amenities', field.handleChange)}
                />
              )}
            </form.Field>
            <form.Field name="description">
              {(field) => (
                <RoomDescriptionField
                  value={field.state.value}
                  error={state.fieldErrors.description ?? resolveFieldError(field.state.meta)}
                  isRequired
                  onChange={actions.changeField('description', field.handleChange)}
                  onBlur={field.handleBlur}
                />
              )}
            </form.Field>
          </FieldSet>
        </CardContent>
        <CardFooter>
          <SaveButton isLoading={state.isSubmitting} disabled={state.isSaveDisabled}>
            {state.isEdit ? undefined : ROOM_FORM_COPY.create}
          </SaveButton>
        </CardFooter>
      </Card>
    </form>
  );
};
