import type { SessionNotice } from './session';

export type SignInErrorKind = 'wrongCredentials' | 'tooManyAttempts' | 'unavailable';

export type ResetRequestErrorKind = 'tooManyAttempts' | 'resetUnavailable' | 'resetMisconfigured';

export type AuthBannerKind = SignInErrorKind | ResetRequestErrorKind | SessionNotice;
