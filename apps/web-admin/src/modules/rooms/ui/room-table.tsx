'use client';

import {
  ErrorState,
  LoadingState,
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui';

import { ROOMS_COPY } from '../config/room-copy';
import { useRoomsTable } from '../model/use-rooms-table';
import { RoomTableRow } from './room-table-row';

const COLUMN_LABELS = Object.values(ROOMS_COPY.columns);

export const RoomTable = () => {
  const { state, actions } = useRoomsTable();

  if (state.status === 'pending') return <LoadingState label={ROOMS_COPY.loading} />;
  if (state.status === 'error') {
    return (
      <ErrorState
        message={ROOMS_COPY.errorTitle}
        retryLabel={ROOMS_COPY.retry}
        onRetry={actions.retry}
      />
    );
  }
  if (state.rooms.length === 0) return <p className="text-muted-foreground">{ROOMS_COPY.empty}</p>;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {COLUMN_LABELS.map((label) => (
            <TableHead key={label}>{label}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {state.rooms.map((room) => (
          <RoomTableRow key={room.id} room={room} />
        ))}
      </TableBody>
    </Table>
  );
};
