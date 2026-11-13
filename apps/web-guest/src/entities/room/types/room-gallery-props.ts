import type { KeyboardEvent, TouchEvent } from 'react';

import type { RoomPhotoResponse } from '@/shared/types';

export type RoomGalleryProps = { photos: RoomPhotoResponse[]; title: string };

export type RoomGalleryModel = {
  state: { index: number; count: number; isViewerOpen: boolean; counter: string };
  actions: {
    openViewer: () => void;
    closeViewer: () => void;
    showNext: () => void;
    showPrevious: () => void;
    handleKeyDown: (event: KeyboardEvent) => void;
    swipeHandlers: {
      onTouchStart: (event: TouchEvent) => void;
      onTouchEnd: (event: TouchEvent) => void;
    };
  };
};

export type RoomPhotoViewerProps = {
  title: string;
  photo: RoomPhotoResponse;
  gallery: RoomGalleryModel;
};
