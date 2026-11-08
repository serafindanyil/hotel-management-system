import type { SessionNotice } from './session';

export type SignInErrorKind = 'wrongCredentials' | 'tooManyAttempts' | 'unavailable';

export type AuthBannerKind = SignInErrorKind | SessionNotice;
