import type { ServiceResponse } from '@/shared/types';
import type { PricingUnit, ServiceKind } from './service-types';

export type ServiceFormDialogProps = {
  service?: ServiceResponse;
  onClose: () => void;
};

export type ServiceRowProps = {
  service: ServiceResponse;
  onEdit: (service: ServiceResponse) => void;
};

export type ServiceStatusButtonProps = {
  serviceId: string;
  serviceName: string;
  isOnSale: boolean;
};

export type ServiceStatusBadgeProps = { isOnSale: boolean };

export type ServiceKindFieldProps = {
  value: ServiceKind;
  error?: string;
  isRequired?: boolean;
  onChange: (value: ServiceKind) => void;
};

export type ServiceUnitFieldProps = {
  value: PricingUnit;
  error?: string;
  isRequired?: boolean;
  onChange: (value: PricingUnit) => void;
};

export type ServiceGridProps = {
  services: ServiceResponse[];
  onEdit: (service: ServiceResponse) => void;
};

export type ServiceTableContentProps = ServiceGridProps & {
  status: 'pending' | 'error' | 'success';
  onRetry: () => void;
};
