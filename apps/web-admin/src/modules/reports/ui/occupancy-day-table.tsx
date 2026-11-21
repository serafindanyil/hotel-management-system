import type { OccupancyDaysProps } from '../types/report-ui-props';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';
import { formatRate } from '../lib/format-rate';

const { columns } = REPORTS_COPY.occupancy;

export const OccupancyDayTable = ({ days }: OccupancyDaysProps) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>{columns.date}</TableHead>
        <TableHead>{columns.held}</TableHead>
        <TableHead>{columns.offered}</TableHead>
        <TableHead>{columns.rate}</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {days.map((day) => (
        <TableRow key={day.date}>
          <TableCell>{day.date}</TableCell>
          <TableCell>{day.roomNightsHeld}</TableCell>
          <TableCell>{day.roomNightsOffered}</TableCell>
          <TableCell>{formatRate(day.rate)}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);
