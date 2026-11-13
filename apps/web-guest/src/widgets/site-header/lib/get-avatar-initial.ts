const AVATAR_FALLBACK = '?';

export const getAvatarInitial = (email: string | null): string =>
  email?.trim().charAt(0).toUpperCase() || AVATAR_FALLBACK;
