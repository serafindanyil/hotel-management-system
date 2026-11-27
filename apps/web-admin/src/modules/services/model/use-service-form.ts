import type { CreateServiceRequest, ServiceResponse } from '@/shared/types';
import type { ServiceFieldName, ServiceFormValues } from '../types/service-types';
import type { ServiceFormDialogProps } from '../types/service-ui-props';

import { useForm } from '@tanstack/react-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { NetworkError } from '@/shared/api';
import {
  notifyLoading,
  notifySuccess,
  submitOnce,
  useFormFailure,
  useSaveGate,
  validateWith,
} from '@/shared/lib';
import { SAVE_COPY } from '@/shared/config';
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

export const useServiceForm = ({ service, onClose }: ServiceFormDialogProps) => {
  const queryClient = useQueryClient();
  const failure = useFormFailure<ServiceFieldName>();
  const createService = useMutation(serviceManagementCreateMutationOptions());
  const updateService = useMutation(serviceManagementUpdateMutationOptions());

  const saveService = (body: CreateServiceRequest) =>
    service
      ? updateService.mutateAsync({ serviceId: service.id, body })
      : createService.mutateAsync({ body });

  const announceSaved = (saved: ServiceResponse, toastId: string | number): void => {
    const message = service
      ? SERVICE_NOTICE_COPY.saved(saved.name)
      : SERVICE_NOTICE_COPY.created(saved.name);
    notifySuccess(message, toastId);
  };

  const submitValues = async (values: ServiceFormValues): Promise<void> => {
    failure.clearFailure();
    const toastId = notifyLoading(SAVE_COPY.saving);
    try {
      const saved = await saveService(buildServiceRequest(values));
      await invalidateServiceQueries(queryClient);
      form.reset(buildServiceFormValues(saved));
      announceSaved(saved, toastId);
      onClose();
    } catch (error) {
      if (error instanceof NetworkError) await invalidateServiceQueries(queryClient);
      failure.applyFailure(mapServiceError(error), toastId);
    }
  };

  const form = useForm({
    defaultValues: service ? buildServiceFormValues(service) : SERVICE_FORM_DEFAULTS,
    validators: validateWith(SERVICE_FORM_SCHEMA),
    onSubmit: ({ value }) => submitValues(value),
  });
  const { isSubmitting, isSaveDisabled } = useSaveGate(form.store, SERVICE_FORM_SCHEMA);

  const handleSubmit = (): void => submitOnce(form);

  const handleOpenChange = (open: boolean): void => {
    if (!open && !isSubmitting) onClose();
  };

  return {
    form,
    state: {
      isEdit: Boolean(service),
      isSubmitting,
      isSaveDisabled,
      fieldErrors: failure.fieldErrors,
    },
    actions: {
      submit: handleSubmit,
      changeField: failure.bindFieldChange,
      openChange: handleOpenChange,
    },
  };
};
