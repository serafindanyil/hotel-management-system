import type { ClassValue } from 'clsx';

import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const TEXT_SIZE_TOKENS = [
  'headline-md',
  'headline-sm',
  'title-md',
  'body-lg',
  'body-md',
  'body-sm',
  'label-md',
  'label-sm',
];

const mergeClasses = extendTailwindMerge({ extend: { theme: { text: TEXT_SIZE_TOKENS } } });

export const cn = (...inputs: ClassValue[]): string => mergeClasses(clsx(inputs));
