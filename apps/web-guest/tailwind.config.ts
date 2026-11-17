import plugin from 'tailwindcss/plugin';

import type { Config } from 'tailwindcss';

import {
  BOX_SHADOW_TOKENS,
  FONT_SIZE_TOKENS,
  GRID_TEMPLATE_COLUMNS_TOKENS,
  HEIGHT_TOKENS,
  MAX_WIDTH_TOKENS,
  SCALE_TOKENS,
  SPACING_TOKENS,
  TRANSITION_DURATION_TOKENS,
  TRANSITION_TIMING_TOKENS,
  Z_INDEX_TOKENS,
} from './src/shared/config/tailwind-tokens';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}', '!./src/shared/config/tailwind-tokens.ts'],
  theme: {
    screens: {
      xs: '24rem',
      sm: '40rem',
      md: '48rem',
      lg: '64rem',
      xl: '80rem',
      '2xl': '87.5rem',
    },
    borderRadius: {
      none: '0',
      sm: '0.125rem',
      full: '9999px',
    },
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',
      primary: {
        100: '#D99981',
        200: '#C97B5D',
        300: '#B85C38',
        400: '#934A2D',
        500: '#6E3821',
      },
      secondary: {
        100: '#F0E2D0',
        200: '#E8D1B4',
        300: '#E0C097',
        400: '#B79161',
        500: '#8D612A',
      },
      neutral: {
        100: '#E8DFDA',
        200: '#A58D8D',
        300: '#6F5D5D',
        400: '#392D2D',
        500: '#171212',
      },
      surface: {
        100: '#FFFFFF',
        200: '#FAF5EE',
      },
      dark: {
        100: '#36241B',
      },
      error: {
        100: '#F6E3E5',
        500: '#9B2335',
      },
      overlay: 'rgba(23, 18, 18, 0.65)',
      scrim: 'rgba(23, 18, 18, 0.6)',
    },
    fontFamily: {
      sans: ['var(--font-jost)', 'sans-serif'],
    },
    extend: {
      height: HEIGHT_TOKENS,
      minHeight: HEIGHT_TOKENS,
      spacing: SPACING_TOKENS,
      maxWidth: MAX_WIDTH_TOKENS,
      boxShadow: BOX_SHADOW_TOKENS,
      gridTemplateColumns: GRID_TEMPLATE_COLUMNS_TOKENS,
      fontSize: FONT_SIZE_TOKENS,
      transitionDuration: TRANSITION_DURATION_TOKENS,
      transitionTimingFunction: TRANSITION_TIMING_TOKENS,
      scale: SCALE_TOKENS,
      zIndex: Z_INDEX_TOKENS,
      animation: {
        'skeleton-wave': 'skeleton-wave 1.5s infinite linear',
      },
      keyframes: {
        'skeleton-wave': {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
    },
  },
  plugins: [
    plugin(({ addBase, theme }) => {
      addBase({
        html: {
          [`@media (min-width: ${theme('screens.2xl')})`]: {
            fontSize: '120%',
          },
        },
      });
    }),
  ],
};

export default config;
