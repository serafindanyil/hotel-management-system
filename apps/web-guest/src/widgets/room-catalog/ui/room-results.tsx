import type { RoomResultsProps } from '../types/room-catalog-view';

import { RoomCard } from '@/entities/room';
import { Alert, Button, Icon } from '@/shared/ui';

import { ROOM_CATALOG_COPY } from '../config/room-catalog-copy';
import { RoomGridSkeleton } from './room-grid-skeleton';

export const RoomResults = ({ view, rooms, message, isBusy, onRetry, onClearFilters }: RoomResultsProps) => {
  if (view === 'loading') return <RoomGridSkeleton />;
  if (view === 'refused') {
    return (
      <Alert variant="error" className="p-lg">
        <p className="text-body-md">{message}</p>
      </Alert>
    );
  }
  if (view === 'error') {
    return (
      <Alert variant="error" className="flex flex-col items-start gap-md p-lg">
        <p className="text-body-md">{ROOM_CATALOG_COPY.error}</p>
        <Button onClick={onRetry}>{ROOM_CATALOG_COPY.tryAgain}</Button>
      </Alert>
    );
  }
  if (view === 'empty') {
    return (
      <div className="flex flex-col items-center gap-md border border-neutral-100 bg-surface-100 p-xl text-center">
        <Icon name="searchOff" className="size-12 text-primary-300" />
        <p className="text-body-lg text-neutral-300">{ROOM_CATALOG_COPY.empty}</p>
        <Button onClick={onClearFilters}>{ROOM_CATALOG_COPY.clearFilters}</Button>
      </div>
    );
  }

  return (
    <ul aria-busy={isBusy} className="grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
      {rooms.map((room) => (
        <li key={room.id}>
          <RoomCard room={room} />
        </li>
      ))}
    </ul>
  );
};
