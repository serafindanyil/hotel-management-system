export const formatSentMessage = (email: string): string =>
  `If an account exists for ${email}, you'll get a link to reset your password. The link works for 1 hour.`;

export const formatResendCountdown = (secondsLeft: number): string =>
  `Send again in ${secondsLeft} s`;
