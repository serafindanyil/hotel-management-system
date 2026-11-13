import type { KeyboardEvent } from 'react';

import type { RoomGalleryModel } from '../types/room-gallery-props';

import { useState } from 'react';

import { formatPhotoCounter, stepPhotoIndex } from '../lib/format-room-gallery';
import { useSwipe } from './use-swipe';

type RoomGalleryOptions = { count: number };

export const useRoomGallery = ({ count }: RoomGalleryOptions): RoomGalleryModel => {
  const [index, setIndex] = useState(0);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const showNext = (): void => setIndex((current) => stepPhotoIndex(current, 1, count));
  const showPrevious = (): void => setIndex((current) => stepPhotoIndex(current, -1, count));
  const swipeHandlers = useSwipe({ onSwipeLeft: showNext, onSwipeRight: showPrevious });

  const handleKeyDown = (event: KeyboardEvent): void => {
    if (event.key === 'ArrowRight') showNext();
    if (event.key === 'ArrowLeft') showPrevious();
  };

  return {
    state: { index, count, isViewerOpen, counter: formatPhotoCounter(index, count) },
    actions: {
      openViewer: () => setIsViewerOpen(true),
      closeViewer: () => setIsViewerOpen(false),
      showNext,
      showPrevious,
      handleKeyDown,
      swipeHandlers,
    },
  };
};
