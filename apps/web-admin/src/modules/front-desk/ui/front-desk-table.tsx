'use client';

import type { FrontDeskTableProps } from '../types/front-desk-ui-props';

import { useMemo } from 'react';

import { DataTable } from '@/shared/ui';

import { buildFrontDeskColumns } from './front-desk-columns';

export const FrontDeskTable = ({ bookings, actions, heading, emptyLabel }: FrontDeskTableProps) => {
  const columns = useMemo(() => buildFrontDeskColumns(actions), [actions]);

  return (
    <DataTable
      data={bookings}
      columns={columns}
      emptyLabel={emptyLabel}
      ariaLabel={heading}
      getRowId={(booking) => booking.id}
    />
  );
};
