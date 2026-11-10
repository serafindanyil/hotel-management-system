const RESET_PASSWORD_MODE = 'resetPassword';

export const parseResetCode = (
  mode: string | string[] | undefined,
  oobCode: string | string[] | undefined,
): string | null =>
  mode === RESET_PASSWORD_MODE && typeof oobCode === 'string' && oobCode !== '' ? oobCode : null;

export const parseInitialEmail = (email: string | string[] | undefined): string =>
  typeof email === 'string' ? email : '';
