'use client';

import { DataTable, ErrorState, LoadingState } from '@/shared/ui';

import { ROOMS_COPY } from '../config/room-copy';
import { useRoomsTable } from '../model/use-rooms-table';
import { ROOM_COLUMNS } from './room-columns';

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

  return (
    <DataTable
      data={state.rooms}
      columns={ROOM_COLUMNS}
      emptyLabel={ROOMS_COPY.empty}
      ariaLabel={ROOMS_COPY.tableLabel}
      getRowId={(room) => room.id}
    />
  );
};
