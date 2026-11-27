import type { PageHeading, ServiceResponse } from '@/shared/types';

export type ServiceFormDialogProps = {
  service?: ServiceResponse;
  onClose: () => void;
};

export type ServiceRowProps = {
  service: ServiceResponse;
  onEdit: (service: ServiceResponse) => void;
};

export type ServiceStatusTarget = {
  serviceId: string;
  serviceName: string;
  isOnSale: boolean;
};

export type ServiceStatusBadgeProps = { isOnSale: boolean };

export type ServiceTableContentProps = {
  status: 'pending' | 'error' | 'success';
  services: ServiceResponse[];
  onEdit: (service: ServiceResponse) => void;
  onRetry: () => void;
};

export type ServiceTableProps = { heading: PageHeading };
