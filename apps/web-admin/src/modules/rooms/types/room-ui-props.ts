import type { RoomDetailsResponse, RoomPhotoResponse, RoomSummaryResponse } from '@/shared/types';
import type { Amenity, RoomCategory } from './room-types';

export type RoomFormProps = { room?: RoomDetailsResponse };

export type RoomEditorProps = { roomId: string };

export type RoomStatusButtonProps = { roomId: string; roomNumber: string; isOnSale: boolean };

export type RoomStatusBadgeProps = { isOnSale: boolean };

export type RoomCategoryFieldProps = {
  value: RoomCategory;
  error?: string;
  isRequired?: boolean;
  onChange: (value: RoomCategory) => void;
};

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

export type RoomPhotoManagerProps = { roomId: string; photos: RoomPhotoResponse[] };

export type RoomPhotoTileProps = {
  photo: RoomPhotoResponse;
  position: number;
  onRemove: (photo: RoomPhotoResponse) => void;
};
