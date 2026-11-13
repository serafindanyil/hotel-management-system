export type RoomPhotoRatio = 'card' | 'gallery';

export type RoomPhotoProps = {
  src?: string;
  alt: string;
  ratio?: RoomPhotoRatio;
  sizes?: string;
  isPriority?: boolean;
  className?: string;
};
