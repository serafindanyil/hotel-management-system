import type { CategoryCardProps } from '../types/landing-page-types';

import { ROOM_CATEGORY_LABELS } from '@/entities/room';
import { cn } from '@/shared/lib';
import { RoomPhoto } from '@/shared/ui';

import {
  CATEGORY_DESCRIPTIONS,
  CATEGORY_FALLBACK_PHOTOS,
  LANDING_PAGE_COPY as COPY,
} from '../config/landing-page-copy';
import { CategoryPriceLine } from './category-price-line';

const PHOTO_SIZES = '(min-width: 1024px) 33vw, 100vw';
const PHOTO_CLASS =
  'absolute inset-0 aspect-auto h-full transition-transform duration-carousel-slide ease-carousel-slide group-hover:scale-card-hover';

export const CategoryCardBody = ({ category, state, start }: CategoryCardProps) => (
  <>
    <RoomPhoto
      src={start?.photoUrl ?? CATEGORY_FALLBACK_PHOTOS[category]}
      alt={`${ROOM_CATEGORY_LABELS[category]} ${COPY.roomAltSuffix}`}
      sizes={PHOTO_SIZES}
      className={cn(PHOTO_CLASS, state === 'comingSoon' && 'opacity-70')}
    />
    <CategoryPriceLine state={state} amountMinor={start?.amountMinor} />
    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-xs bg-overlay p-md">
      <h3 className="text-headline-sm font-semibold text-surface-100">{ROOM_CATEGORY_LABELS[category]}</h3>
      <p className="text-body-md text-secondary-100">{CATEGORY_DESCRIPTIONS[category]}</p>
      {state !== 'comingSoon' && (
        <span className="text-body-sm text-surface-100 underline-offset-4 group-hover:underline">
          {COPY.seeRooms}
        </span>
      )}
    </div>
  </>
);
