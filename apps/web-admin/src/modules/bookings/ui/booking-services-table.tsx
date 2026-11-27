import type { ColumnDef } from '@tanstack/react-table';
import type { BookingServiceRow } from '../types/booking-types';
import type { BookingServicesTableProps } from '../types/booking-ui-props';

import { DataTable, SectionCard } from '@/shared/ui';

import { BOOKING_DETAILS_COPY } from '../config/booking-copy';

const { serviceColumns } = BOOKING_DETAILS_COPY;

const SERVICE_COLUMNS: ColumnDef<BookingServiceRow>[] = [
  {
    accessorKey: 'name',
    header: serviceColumns.name,
    meta: { cellClassName: 'font-medium' },
  },
  { accessorKey: 'unitPrice', header: serviceColumns.unitPrice },
  { accessorKey: 'amount', header: serviceColumns.amount },
];

export const BookingServicesTable = ({ services }: BookingServicesTableProps) => (
  <SectionCard title={BOOKING_DETAILS_COPY.servicesHeading}>
    <DataTable
      data={services}
      columns={SERVICE_COLUMNS}
      emptyLabel={BOOKING_DETAILS_COPY.noServices}
      ariaLabel={BOOKING_DETAILS_COPY.servicesHeading}
      getRowId={(service) => service.key}
    />
  </SectionCard>
);
