import type { RoomSummaryResponse } from '@/shared/types';

export type RoomSource = {
  rooms: RoomSummaryResponse[];
  isError: boolean;
  isPending: boolean;
  isPlaceholderData: boolean;
  error: Error | null;
  retry: () => void;
};
