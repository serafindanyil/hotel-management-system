export const readErrorMessage = (error: unknown, fallback: string): string =>
  error instanceof Error ? error.message : fallback;
