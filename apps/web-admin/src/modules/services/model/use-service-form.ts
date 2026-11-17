import type { CreateServiceRequest, ServiceResponse } from '@/shared/types';
import type {
  ServiceFieldName,
  ServiceFormFailure,
  ServiceFormValues,
} from '../types/service-types';
import type { ServiceFormDialogProps } from '../types/service-ui-props';

import { useForm, useStore } from '@tanstack/react-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { NetworkError } from '@/shared/api';
import { notifyError, notifySuccess, removeFieldError, useSchemaValid } from '@/shared/lib';
import {
  serviceManagementCreateMutationOptions,
  serviceManagementUpdateMutationOptions,
} from '@/shared/types';

import { SERVICE_NOTICE_COPY } from '../config/service-copy';
import { mapServiceError } from '../lib/map-service-error';
import { SERVICE_FORM_SCHEMA } from '../lib/service-form-schema';
import {
  buildServiceFormValues,
  buildServiceRequest,
  SERVICE_FORM_DEFAULTS,
} from '../lib/service-form-values';
import { invalidateServiceQueries } from './service-queries';

const EMPTY_FAILURE: ServiceFormFailure = { fieldErrors: {} };

export const useServiceForm = ({ service, onClose }: ServiceFormDialogProps) => {
  const queryClient = useQueryClient();
  const [failure, setFailure] = useState<ServiceFormFailure>(EMPTY_FAILURE);
  const createService = useMutation(serviceManagementCreateMutationOptions());
  const updateService = useMutation(serviceManagementUpdateMutationOptions());

  const saveService = (body: CreateServiceRequest) =>
    service
      ? updateService.mutateAsync({ serviceId: service.id, body })
      : createService.mutateAsync({ body });

  const announceSaved = (saved: ServiceResponse): void => {
    notifySuccess(
      service ? SERVICE_NOTICE_COPY.saved(saved.name) : SERVICE_NOTICE_COPY.created(saved.name),
    );
  };

  const applyFailure = (next: ServiceFormFailure): void => {
    setFailure({ fieldErrors: next.fieldErrors });
    if (next.message) notifyError(next.message);
  };

  const submitValues = async (values: ServiceFormValues): Promise<void> => {
    setFailure(EMPTY_FAILURE);
    try {
      const saved = await saveService(buildServiceRequest(values));
      await invalidateServiceQueries(queryClient);
      announceSaved(saved);
      onClose();
    } catch (error) {
      if (error instanceof NetworkError) await invalidateServiceQueries(queryClient);
      applyFailure(mapServiceError(error));
    }
  };

  const form = useForm({
    defaultValues: service ? buildServiceFormValues(service) : SERVICE_FORM_DEFAULTS,
    validators: {
      onChange: SERVICE_FORM_SCHEMA,
      onBlur: SERVICE_FORM_SCHEMA,
      onSubmit: SERVICE_FORM_SCHEMA,
    },
    onSubmit: ({ value }) => submitValues(value),
  });
  const isSubmitting = useStore(form.store, (state) => state.isSubmitting);
  const isSchemaValid = useSchemaValid(form.store, SERVICE_FORM_SCHEMA);

  const handleSubmit = (): void => {
    if (!isSubmitting) void form.handleSubmit();
  };

  const handleFieldChange = (name: ServiceFieldName): void => {
    setFailure((current) => removeFieldError(current, name));
  };

  const handleOpenChange = (open: boolean): void => {
    if (!open && !isSubmitting) onClose();
  };

  return {
    form,
    state: {
      isEdit: Boolean(service),
      isSubmitting,
      isSubmitDisabled: isSubmitting || !isSchemaValid,
      fieldErrors: failure.fieldErrors,
    },
    actions: { submit: handleSubmit, changeField: handleFieldChange, openChange: handleOpenChange },
  };
};
