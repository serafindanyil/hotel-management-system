import { buildPrivatePageMetadata } from '@/shared/lib';

export const NOT_FOUND_PAGE_COPY = {
  title: "We can't find that page",
  text: 'The link may be old or the address mistyped.',
  goHome: 'Go to home',
  browseRooms: 'Browse rooms',
  metadataTitle: 'Page not found',
} as const;

export const NOT_FOUND_ILLUSTRATION = {
  src: '/images/not-found.svg',
  width: 778,
  height: 915,
} as const;

export const NOT_FOUND_PAGE_METADATA = buildPrivatePageMetadata(NOT_FOUND_PAGE_COPY.metadataTitle);
