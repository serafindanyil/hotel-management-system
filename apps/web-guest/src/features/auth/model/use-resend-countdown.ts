import { useEffect, useState } from 'react';

const RESEND_DELAY_SECONDS = 60;
const TICK_MS = 1000;

export const useResendCountdown = () => {
  const [secondsLeft, setSecondsLeft] = useState(RESEND_DELAY_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((seconds) => seconds - 1), TICK_MS);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const restart = (): void => setSecondsLeft(RESEND_DELAY_SECONDS);

  return { secondsLeft, restart };
};
