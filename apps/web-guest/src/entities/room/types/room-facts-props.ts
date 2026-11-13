import type { RoomDetailsResponse } from '@/shared/types';

export type RoomFactsProps = {
  room: Pick<
    RoomDetailsResponse,
    'number' | 'category' | 'capacity' | 'beds' | 'amenities' | 'description'
  >;
};
