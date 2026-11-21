import type { BookingServicesTableProps } from '../types/booking-ui-props';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui';

import { BOOKING_DETAILS_COPY } from '../config/booking-copy';

const COLUMN_LABELS = Object.values(BOOKING_DETAILS_COPY.serviceColumns);

export const BookingServicesTable = ({ services }: BookingServicesTableProps) => (
  <section className="grid gap-3">
    <h2 className="text-lg font-semibold">{BOOKING_DETAILS_COPY.servicesHeading}</h2>
    {services.length === 0 ? (
      <p className="text-muted-foreground">{BOOKING_DETAILS_COPY.noServices}</p>
    ) : (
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
            <TableRow key={service.key}>
              <TableCell className="font-medium">{service.name}</TableCell>
              <TableCell>{service.unitPrice}</TableCell>
              <TableCell>{service.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )}
  </section>
);
