'use client';

import type { FormEvent } from 'react';
import type { ServiceFormDialogProps } from '../types/service-ui-props';

import { resolveFieldError } from '@/shared/lib';
import {
  Alert,
  AlertDescription,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  TextField,
} from '@/shared/ui';

import { SERVICE_FORM_COPY } from '../config/service-copy';
import { useServiceForm } from '../model/use-service-form';
import { ServiceKindField } from './service-kind-field';
import { ServiceUnitField } from './service-unit-field';

export const ServiceFormDialog = ({ service, onClose }: ServiceFormDialogProps) => {
  const { form, state, actions } = useServiceForm({ service, onClose });
  const title = state.isEdit ? SERVICE_FORM_COPY.editTitle : SERVICE_FORM_COPY.createTitle;
  const submitLabel = state.isEdit ? SERVICE_FORM_COPY.save : SERVICE_FORM_COPY.create;
  const busyLabel = state.isEdit ? SERVICE_FORM_COPY.saving : SERVICE_FORM_COPY.creating;

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    actions.submit();
  };

  return (
    <Dialog open onOpenChange={actions.openChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{SERVICE_FORM_COPY.description}</DialogDescription>
        </DialogHeader>
        <form noValidate onSubmit={handleSubmit} className="grid gap-4">
          {state.message && (
            <Alert variant="destructive">
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
          <form.Field name="name">
            {(field) => (
              <TextField
                label={SERVICE_FORM_COPY.name}
                name={field.name}
                value={field.state.value}
                onChange={(event) => {
                  actions.changeField('name');
                  field.handleChange(event.target.value);
                }}
                onBlur={field.handleBlur}
                error={state.fieldErrors.name ?? resolveFieldError(field.state.meta)}
              />
            )}
          </form.Field>
          <form.Field name="kind">
            {(field) => (
              <ServiceKindField
                value={field.state.value}
                error={state.fieldErrors.kind}
                onChange={(value) => {
                  actions.changeField('kind');
                  field.handleChange(value);
                }}
              />
            )}
          </form.Field>
          <form.Field name="priceUah">
            {(field) => (
              <TextField
                label={SERVICE_FORM_COPY.price}
                inputMode="decimal"
                name={field.name}
                value={field.state.value}
                onChange={(event) => {
                  actions.changeField('priceUah');
                  field.handleChange(event.target.value);
                }}
                onBlur={field.handleBlur}
                error={state.fieldErrors.priceUah ?? resolveFieldError(field.state.meta)}
              />
            )}
          </form.Field>
          <form.Field name="unit">
            {(field) => (
              <ServiceUnitField
                value={field.state.value}
                error={state.fieldErrors.unit}
                onChange={(value) => {
                  actions.changeField('unit');
                  field.handleChange(value);
                }}
              />
            )}
          </form.Field>
          <DialogFooter>
            <Button type="button" variant="outline" disabled={state.isSubmitting} onClick={onClose}>
              {SERVICE_FORM_COPY.cancel}
            </Button>
            <Button type="submit" disabled={state.isSubmitting}>
              {state.isSubmitting ? busyLabel : submitLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
