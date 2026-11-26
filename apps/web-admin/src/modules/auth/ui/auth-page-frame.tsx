import type { AuthPageFrameProps } from '../types/auth-ui-props';

import { APP_NAME } from '@/shared/config';

export const AuthPageFrame = ({ children }: AuthPageFrameProps) => (
  <main className="flex min-h-svh items-center justify-center bg-muted p-6">
    <div className="flex w-full max-w-sm flex-col gap-6">
      <p className="text-center text-lg font-semibold">{APP_NAME}</p>
      {children}
    </div>
  </main>
);
