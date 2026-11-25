const BYTES_IN_KILOBYTE = 1024;
const BYTES_IN_MEGABYTE = BYTES_IN_KILOBYTE * 1024;
const FRACTION_DIGITS = 1;

export const formatBytes = (bytes: number): string => {
  if (bytes < BYTES_IN_KILOBYTE) return `${bytes} B`;
  if (bytes < BYTES_IN_MEGABYTE) {
    return `${(bytes / BYTES_IN_KILOBYTE).toFixed(FRACTION_DIGITS)} KB`;
  }

  return `${(bytes / BYTES_IN_MEGABYTE).toFixed(FRACTION_DIGITS)} MB`;
};
