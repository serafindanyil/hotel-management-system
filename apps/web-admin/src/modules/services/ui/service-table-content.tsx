import type { ServiceTableContentProps } from '../types/service-ui-props';

import { ErrorState, LoadingState } from '@/shared/ui';

import { SERVICES_COPY } from '../config/service-copy';
import { ServiceGrid } from './service-grid';

export const ServiceTableContent = ({
  status,
  services,
  onEdit,
  onRetry,
}: ServiceTableContentProps) => {
  if (status === 'pending') return <LoadingState label={SERVICES_COPY.loading} />;
  if (status === 'error') {
    return (
      <ErrorState
        message={SERVICES_COPY.errorTitle}
        retryLabel={SERVICES_COPY.retry}
        onRetry={onRetry}
      />
    );
  }
  if (services.length === 0) return <p className="text-muted-foreground">{SERVICES_COPY.empty}</p>;
  return <ServiceGrid services={services} onEdit={onEdit} />;
};
