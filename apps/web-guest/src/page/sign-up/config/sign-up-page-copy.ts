import { buildPrivatePageMetadata } from '@/shared/lib';

export const SIGN_UP_PAGE_COPY = {
  title: 'Create your account',
  photoSrc: '/images/sign-up-reception.jpg',
  subtitle: 'Book faster, manage your stays and earn bonus points.',
  metadataTitle: 'Create an account',
} as const;

export const SIGN_UP_PAGE_METADATA = buildPrivatePageMetadata(SIGN_UP_PAGE_COPY.metadataTitle);
