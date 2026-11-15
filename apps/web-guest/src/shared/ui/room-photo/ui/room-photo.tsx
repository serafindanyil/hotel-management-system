import Image from 'next/image';

import type { RoomPhotoProps, RoomPhotoRatio } from '../types/room-photo-props';

import { cn } from '@/shared/lib';

import { RoomPhotoPlaceholder } from './room-photo-placeholder';

const RATIO_CLASSES = {
  card: 'aspect-[4/3]',
  gallery: 'aspect-[3/2]',
} as const satisfies Record<RoomPhotoRatio, string>;

export const RoomPhoto = ({
  src,
  alt,
  ratio = 'card',
  sizes,
  isPriority = false,
  className,
}: RoomPhotoProps) => (
  <div className={cn('relative w-full overflow-hidden', RATIO_CLASSES[ratio], className)}>
    {src ? (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={isPriority}
        draggable={false}
        className="object-cover"
      />
    ) : (
      <RoomPhotoPlaceholder />
    )}
  </div>
);
