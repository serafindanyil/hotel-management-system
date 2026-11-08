import { buildPrivatePageMetadata } from '@/shared/lib';

export const SIGN_IN_PAGE_COPY = { title: 'Sign in' } as const;

export const SIGN_IN_PAGE_METADATA = buildPrivatePageMetadata(SIGN_IN_PAGE_COPY.title);
