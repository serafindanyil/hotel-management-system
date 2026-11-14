import type { CreateServiceRequest } from '@/shared/types';
import type {
  ServiceFieldName,
  ServiceFormFailure,
  ServiceFormValues,
} from '../types/service-types';
import type { ServiceFormDialogProps } from '../types/service-ui-props';

import { useForm, useStore } from '@tanstack/react-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { removeFieldError } from '@/shared/lib';
import {
  serviceManagementCreateMutationOptions,
  serviceManagementUpdateMutationOptions,
} from '@/shared/types';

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

  const submitValues = async (values: ServiceFormValues): Promise<void> => {
    setFailure(EMPTY_FAILURE);
    try {
      await saveService(buildServiceRequest(values));
      await invalidateServiceQueries(queryClient);
      onClose();
    } catch (error) {
      setFailure(mapServiceError(error));
    }
  };

  const form = useForm({
    defaultValues: service ? buildServiceFormValues(service) : SERVICE_FORM_DEFAULTS,
    validators: { onBlur: SERVICE_FORM_SCHEMA, onSubmit: SERVICE_FORM_SCHEMA },
    onSubmit: ({ value }) => submitValues(value),
  });
  const isSubmitting = useStore(form.store, (state) => state.isSubmitting);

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
      message: failure.message,
      fieldErrors: failure.fieldErrors,
    },
    actions: { submit: handleSubmit, changeField: handleFieldChange, openChange: handleOpenChange },
  };
};
