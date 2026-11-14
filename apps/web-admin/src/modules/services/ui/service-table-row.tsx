import type { ServiceRowProps } from '../types/service-ui-props';

import { formatMoney } from '@/shared/lib';
import { Button, TableCell, TableRow } from '@/shared/ui';

import { SERVICES_COPY } from '../config/service-copy';
import { PRICING_UNIT_LABELS, SERVICE_KIND_LABELS } from '../config/service-labels';
import { ServiceStatusBadge } from './service-status-badge';
import { ServiceStatusButton } from './service-status-button';

export const ServiceTableRow = ({ service, onEdit }: ServiceRowProps) => (
  <TableRow>
    <TableCell className="font-medium">{service.name}</TableCell>
    <TableCell>{SERVICE_KIND_LABELS[service.kind]}</TableCell>
    <TableCell>
      {formatMoney(service.price.amountMinor)} {PRICING_UNIT_LABELS[service.unit]}
    </TableCell>
    <TableCell>
      <ServiceStatusBadge isOnSale={service.onSale} />
    </TableCell>
    <TableCell>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => onEdit(service)}>
          {SERVICES_COPY.edit}
        </Button>
        <ServiceStatusButton
          serviceId={service.id}
          serviceName={service.name}
          isOnSale={service.onSale}
        />
      </div>
    </TableCell>
  </TableRow>
);
