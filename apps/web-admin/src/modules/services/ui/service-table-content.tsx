'use client';

import type { ServiceTableContentProps } from '../types/service-ui-props';

import { useMemo } from 'react';

import { DataTable, ErrorState, LoadingState } from '@/shared/ui';

import { SERVICES_COPY } from '../config/service-copy';
import { buildServiceColumns } from './service-columns';

export const ServiceTableContent = ({
  status,
  services,
  onEdit,
  onRetry,
}: ServiceTableContentProps) => {
  const columns = useMemo(() => buildServiceColumns(onEdit), [onEdit]);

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
  return (
    <DataTable
      data={services}
      columns={columns}
      emptyLabel={SERVICES_COPY.empty}
      ariaLabel={SERVICES_COPY.tableLabel}
      getRowId={(service) => service.id}
    />
  );
};
