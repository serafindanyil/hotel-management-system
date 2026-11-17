import { BookingBusyError, RoomUnavailableError } from '../domain/errors.js';

const EXCLUSION_VIOLATION = '23P01';
const LOCK_NOT_AVAILABLE = '55P03';
const TRANSACTION_API_ERROR = 'P2028';
const MAX_CAUSE_DEPTH = 8;

const readText = (value: unknown): string | null => (typeof value === 'string' ? value : null);

const readField = (source: unknown, key: string): unknown =>
  typeof source === 'object' && source !== null ? (source as Record<string, unknown>)[key] : undefined;

// Every code an error of the Prisma driver adapter may carry, wherever it sits.
const readCodes = (error: unknown): string[] => {
  const meta = readField(error, 'meta');
  const adapterCause = readField(readField(meta, 'driverAdapterError'), 'cause');
  return [
    readField(error, 'code'),
    readField(error, 'originalCode'),
    readField(meta, 'code'),
    readField(adapterCause, 'originalCode'),
  ].flatMap((code) => readText(code) ?? []);
};

const collectCodes = (error: unknown): Set<string> => {
  const codes = new Set<string>();
  let current = error;
  for (let depth = 0; depth < MAX_CAUSE_DEPTH && current !== undefined && current !== null; depth += 1) {
    readCodes(current).forEach((code) => codes.add(code));
    current = readField(current, 'cause');
  }
  return codes;
};

// Turns a database refusal the booking rules own into its domain error; any other error is returned as it is.
export const mapDatabaseError = (error: unknown): unknown => {
  const codes = collectCodes(error);
  if (codes.has(EXCLUSION_VIOLATION)) return new RoomUnavailableError();
  if (codes.has(LOCK_NOT_AVAILABLE) || codes.has(TRANSACTION_API_ERROR)) return new BookingBusyError();
  return error;
};
