import { useEffect, useRef } from 'react';

type UseHandleQuoteErrorOptions = { error: unknown; onError: (error: unknown) => void };

export const useHandleQuoteError = ({ error, onError }: UseHandleQuoteErrorOptions): void => {
  const handledErrorRef = useRef<unknown>(null);

  useEffect(() => {
    if (!error || handledErrorRef.current === error) return;
    handledErrorRef.current = error;
    onError(error);
  }, [error, onError]);
};
