import { UpstreamUnavailableError } from '../../../shared/upstream-unavailable-error.js';

const FIREBASE_TIMEOUT_MS = 10_000;

// The SDK sets no deadline on its calls, so a dropped route would hang a request or a command.
export const withFirebaseDeadline = async <T>(call: Promise<T>): Promise<T> => {
  let timer: NodeJS.Timeout | undefined;
  const deadline = new Promise<never>((_resolve, reject) => {
    timer = setTimeout(() => reject(new UpstreamUnavailableError()), FIREBASE_TIMEOUT_MS);
  });
  try {
    return await Promise.race([call, deadline]);
  } finally {
    clearTimeout(timer);
  }
};
