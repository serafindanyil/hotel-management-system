import type { HTMLAttributes } from 'react';

export type AlertVariant = 'info' | 'error';

export type AlertProps = HTMLAttributes<HTMLDivElement> & { variant?: AlertVariant };
