'use client';

import type { ServiceStatusButtonProps } from '../types/service-ui-props';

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
} from '@/shared/ui';

import { SERVICE_STATUS_COPY, SERVICES_COPY } from '../config/service-copy';
import { useServiceStatusAction } from '../model/use-service-status-action';

export const ServiceStatusButton = ({
  serviceId,
  serviceName,
  isOnSale,
}: ServiceStatusButtonProps) => {
  const { state, actions } = useServiceStatusAction({ serviceId, isOnSale });
  const title = isOnSale ? SERVICE_STATUS_COPY.withdrawTitle : SERVICE_STATUS_COPY.restoreTitle;
  const description = isOnSale
    ? SERVICE_STATUS_COPY.withdrawDescription(serviceName)
    : SERVICE_STATUS_COPY.restoreDescription(serviceName);
  const confirmLabel = isOnSale
    ? SERVICE_STATUS_COPY.withdrawConfirm
    : SERVICE_STATUS_COPY.restoreConfirm;

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => actions.openChange(true)}>
        {isOnSale ? SERVICES_COPY.withdraw : SERVICES_COPY.restore}
      </Button>
      <Dialog open={state.isOpen} onOpenChange={actions.openChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
          {state.errorMessage && (
            <Alert variant="destructive">
              <AlertDescription>{state.errorMessage}</AlertDescription>
            </Alert>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              disabled={state.isPending}
              onClick={() => actions.openChange(false)}
            >
              {SERVICE_STATUS_COPY.cancel}
            </Button>
            <Button disabled={state.isPending} onClick={actions.confirm}>
              {state.isPending ? SERVICE_STATUS_COPY.working : confirmLabel}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
