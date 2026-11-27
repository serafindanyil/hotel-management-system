'use client';

import type { FormEvent } from 'react';
import type { ServiceFormDialogProps } from '../types/service-ui-props';

import { resolveFieldError } from '@/shared/lib';
import { FormDialog, SaveButton, SelectField, TextField } from '@/shared/ui';

import { SERVICE_FORM_COPY } from '../config/service-copy';
import { PRICING_UNIT_OPTIONS, SERVICE_KIND_OPTIONS } from '../config/service-labels';
import { useServiceForm } from '../model/use-service-form';

export const ServiceFormDialog = ({ service, onClose }: ServiceFormDialogProps) => {
  const { form, state, actions } = useServiceForm({ service, onClose });
  const title = state.isEdit ? SERVICE_FORM_COPY.editTitle : SERVICE_FORM_COPY.createTitle;

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    actions.submit();
  };

  return (
    <FormDialog
      title={title}
      description={SERVICE_FORM_COPY.description}
      isDisabled={state.isSubmitting}
      onOpenChange={actions.openChange}
      onSubmit={handleSubmit}
      submitSlot={
        <SaveButton isLoading={state.isSubmitting} disabled={state.isSaveDisabled}>
          {state.isEdit ? undefined : SERVICE_FORM_COPY.create}
        </SaveButton>
      }
    >
      <form.Field name="name">
        {(field) => (
          <TextField
            label={SERVICE_FORM_COPY.name}
            isRequired
            name={field.name}
            value={field.state.value}
            error={state.fieldErrors.name ?? resolveFieldError(field.state.meta)}
            onChange={actions.changeField('name', field.handleChange)}
            onBlur={field.handleBlur}
          />
        )}
      </form.Field>
      <form.Field name="kind">
        {(field) => (
          <SelectField
            label={SERVICE_FORM_COPY.kind}
            options={SERVICE_KIND_OPTIONS}
            value={field.state.value}
            error={state.fieldErrors.kind ?? resolveFieldError(field.state.meta)}
            isRequired
            onChange={actions.changeField('kind', field.handleChange)}
          />
        )}
      </form.Field>
      <form.Field name="priceUah">
        {(field) => (
          <TextField
            label={SERVICE_FORM_COPY.price}
            isRequired
            inputMode="decimal"
            name={field.name}
            value={field.state.value}
            error={state.fieldErrors.priceUah ?? resolveFieldError(field.state.meta)}
            onChange={actions.changeField('priceUah', field.handleChange)}
            onBlur={field.handleBlur}
          />
        )}
      </form.Field>
      <form.Field name="unit">
        {(field) => (
          <SelectField
            label={SERVICE_FORM_COPY.unit}
            options={PRICING_UNIT_OPTIONS}
            value={field.state.value}
            error={state.fieldErrors.unit ?? resolveFieldError(field.state.meta)}
            isRequired
            onChange={actions.changeField('unit', field.handleChange)}
          />
        )}
      </form.Field>
    </FormDialog>
  );
};
