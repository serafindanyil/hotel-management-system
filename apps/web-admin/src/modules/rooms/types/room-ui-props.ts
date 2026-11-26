import type { RoomDetailsResponse, RoomSummaryResponse } from '@/shared/types';
import type { Amenity } from './room-types';

export type RoomFormProps = { room?: RoomDetailsResponse };

export type RoomEditorProps = { roomId: string };

export type RoomStatusButtonProps = { roomId: string; roomNumber: string; isOnSale: boolean };

export type RoomStatusBadgeProps = { isOnSale: boolean };

export type RoomAmenitiesFieldProps = {
  value: Amenity[];
  error?: string;
  onChange: (value: Amenity[]) => void;
};

export type RoomDescriptionFieldProps = {
  value: string;
  error?: string;
  isRequired?: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
};

export type RoomRowProps = { room: RoomSummaryResponse };

export type RoomPhotosTabProps = { room: RoomDetailsResponse };

export type RoomSaleStatusCardProps = { room: RoomDetailsResponse };
