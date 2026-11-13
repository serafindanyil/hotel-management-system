import type { TouchEvent } from 'react';

import { useRef } from 'react';

import { SWIPE_THRESHOLD_PX } from '../config/room-gallery-copy';

type SwipeOptions = { onSwipeLeft: () => void; onSwipeRight: () => void };

export const useSwipe = ({ onSwipeLeft, onSwipeRight }: SwipeOptions) => {
  const startX = useRef<number | null>(null);

  const handleTouchStart = (event: TouchEvent): void => {
    startX.current = event.touches.item(0)?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent): void => {
    const start = startX.current;
    const end = event.changedTouches.item(0)?.clientX;
    startX.current = null;
    if (start === null || end === undefined) return;
    const distance = end - start;
    if (Math.abs(distance) < SWIPE_THRESHOLD_PX) return;
    if (distance < 0) {
      onSwipeLeft();
      return;
    }
    onSwipeRight();
  };

  return { onTouchStart: handleTouchStart, onTouchEnd: handleTouchEnd };
};
