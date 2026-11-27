import type { ColumnDef } from '@tanstack/react-table';
import type { ServiceResponse } from '@/shared/types';
import type { ServiceRowProps } from '../types/service-ui-props';

import { formatMoney } from '@/shared/lib';
import { buildActionsColumn, sortableHeader } from '@/shared/ui';

import { SERVICES_COPY } from '../config/service-copy';
import { PRICING_UNIT_LABELS, SERVICE_KIND_LABELS } from '../config/service-labels';
import { ServiceRowActions } from './service-row-actions';
import { ServiceStatusBadge } from './service-status-badge';

const { columns } = SERVICES_COPY;

const SERVICE_DATA_COLUMNS: ColumnDef<ServiceResponse>[] = [
  {
    id: 'name',
    accessorFn: (service) => service.name,
    ...sortableHeader(columns.name, { cellClassName: 'font-medium' }),
  },
  {
    id: 'kind',
    accessorFn: (service) => SERVICE_KIND_LABELS[service.kind],
    ...sortableHeader(columns.kind),
  },
  {
    id: 'price',
    accessorFn: (service) => service.price.amountMinor,
    ...sortableHeader(columns.price),
    cell: ({ row }) =>
      `${formatMoney(row.original.price.amountMinor)} ${PRICING_UNIT_LABELS[row.original.unit]}`,
  },
  {
    id: 'status',
    accessorFn: (service) => service.onSale,
    header: columns.status,
    enableSorting: false,
    cell: ({ row }) => <ServiceStatusBadge isOnSale={row.original.onSale} />,
  },
];

export const buildServiceColumns = (
  onEdit: ServiceRowProps['onEdit'],
): ColumnDef<ServiceResponse>[] => [
  ...SERVICE_DATA_COLUMNS,
  buildActionsColumn(columns.actions, (service) => (
    <ServiceRowActions service={service} onEdit={onEdit} />
  )),
];
