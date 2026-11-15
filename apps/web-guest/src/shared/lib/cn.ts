import type { ClassValue } from 'clsx';

import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

import {
  BOX_SHADOW_TOKENS,
  FONT_SIZE_TOKENS,
  HEIGHT_TOKENS,
  MAX_WIDTH_TOKENS,
  SCALE_TOKENS,
  SPACING_TOKENS,
  TRANSITION_DURATION_TOKENS,
  TRANSITION_TIMING_TOKENS,
} from '@/shared/config/tailwind-tokens';

const mergeClasses = extendTailwindMerge({
  extend: {
    theme: { spacing: Object.keys(SPACING_TOKENS) },
    classGroups: {
      'font-size': [{ text: Object.keys(FONT_SIZE_TOKENS) }],
      'max-w': [{ 'max-w': Object.keys(MAX_WIDTH_TOKENS) }],
      h: [{ h: Object.keys(HEIGHT_TOKENS) }],
      'min-h': [{ 'min-h': Object.keys(HEIGHT_TOKENS) }],
      shadow: [{ shadow: Object.keys(BOX_SHADOW_TOKENS) }],
      duration: [{ duration: Object.keys(TRANSITION_DURATION_TOKENS) }],
      ease: [{ ease: Object.keys(TRANSITION_TIMING_TOKENS) }],
      scale: [{ scale: Object.keys(SCALE_TOKENS) }],
    },
  },
});

export const cn = (...inputs: ClassValue[]): string => mergeClasses(clsx(inputs));
