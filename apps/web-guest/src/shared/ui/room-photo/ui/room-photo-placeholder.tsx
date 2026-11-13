import { ROOM_PHOTO_COPY } from '../config/room-photo-copy';

export const RoomPhotoPlaceholder = () => (
  <div
    role="img"
    aria-label={ROOM_PHOTO_COPY.placeholderAlt}
    className="flex size-full items-center justify-center bg-neutral-100 text-neutral-200"
  >
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-12"
    >
      <path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" />
      <circle cx="7" cy="11" r="1.5" />
    </svg>
  </div>
);
