import type { ServiceGridProps } from '../types/service-ui-props';

import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/shared/ui';

import { SERVICES_COPY } from '../config/service-copy';
import { ServiceTableRow } from './service-table-row';

const COLUMN_LABELS = Object.values(SERVICES_COPY.columns);

export const ServiceGrid = ({ services, onEdit }: ServiceGridProps) => (
  <Table>
    <TableHeader>
      <TableRow>
        {COLUMN_LABELS.map((label) => (
          <TableHead key={label}>{label}</TableHead>
        ))}
      </TableRow>
    </TableHeader>
    <TableBody>
      {services.map((service) => (
        <ServiceTableRow key={service.id} service={service} onEdit={onEdit} />
      ))}
    </TableBody>
  </Table>
);
