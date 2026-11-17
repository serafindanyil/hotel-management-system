type FontSizeToken = [string, { lineHeight: string; letterSpacing?: string; fontWeight: string }];

const toRem = (rem: number): string => `${rem}rem`;

const BOOKING_PANEL_WIDTH_REM = 21.25;
const BOOKING_PANEL_PADDING_REM = 1.5;
const BOOKING_PANEL_BORDER_REM = 0.0625;
const STAY_FIELD_WIDTH_REM =
  BOOKING_PANEL_WIDTH_REM - 2 * (BOOKING_PANEL_PADDING_REM + BOOKING_PANEL_BORDER_REM);

export const SPACING_TOKENS: Record<string, string> = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: toRem(BOOKING_PANEL_PADDING_REM),
  xl: '2rem',
  '2xl': '3rem',
  section: '6rem',
  'section-sm': '3.5rem',
  gutter: '1.5rem',
  margin: '2.5rem',
  'margin-sm': '1rem',
  'touch-target': '2.75rem',
  'icon-sm': '0.9375rem',
  'icon-md': '1.125rem',
  'stay-photo': '16.25rem',
  'booking-panel': toRem(BOOKING_PANEL_WIDTH_REM),
  'stay-field': toRem(STAY_FIELD_WIDTH_REM),
  header: '4.5rem',
};

export const MAX_WIDTH_TOKENS: Record<string, string> = {
  container: '71.875rem',
  hero: '42rem',
  intro: '36rem',
  card: '27.5rem',
};

export const HEIGHT_TOKENS: Record<string, string> = {
  'screen-safe': '100dvh',
  'screen-small': '100svh',
  'hero-mobile': '54.5rem',
  'hero-desktop': '46.25rem',
  'auth-main': '50.125rem',
  'date-picker-panel': '20.5rem',
  'field-message': '1.4rem',
  'form-alert': '2.9rem',
};

export const GRID_TEMPLATE_COLUMNS_TOKENS: Record<string, string> = {
  'calendar-week': 'repeat(7, 2rem)',
};

export const BOX_SHADOW_TOKENS: Record<string, string> = {
  menu: '0 12px 32px rgb(23 18 18 / 0.24)',
  'date-picker': '0 8px 24px rgb(23 18 18 / 0.08)',
};

export const TRANSITION_DURATION_TOKENS: Record<string, string> = {
  400: '400ms',
  'state-change': '180ms',
  'surface-enter': '240ms',
  'surface-exit': '160ms',
  'carousel-slide': '400ms',
  'page-load-reveal': '600ms',
  'skeleton-pulse': '1600ms',
};

export const TRANSITION_TIMING_TOKENS: Record<string, string> = {
  'state-change': 'ease',
  'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
  'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)',
  'carousel-slide': 'ease-in-out',
  'page-load-reveal': 'ease-out',
  'skeleton-pulse': 'ease-in-out',
};

export const Z_INDEX_TOKENS: Record<string, string> = {
  'date-picker': '1000',
};

export const SCALE_TOKENS: Record<string, string> = {
  'card-hover': '1.02',
};

export const FONT_SIZE_TOKENS: Record<string, FontSizeToken> = {
  display: ['3rem', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '300' }],
  'display-sm': ['2.125rem', { lineHeight: '1.2', fontWeight: '300' }],
  'display-mobile': ['2rem', { lineHeight: '1.2', fontWeight: '300' }],
  'headline-lg': ['2.25rem', { lineHeight: '1.2', fontWeight: '300' }],
  'headline-lg-sm': ['1.75rem', { lineHeight: '1.25', fontWeight: '300' }],
  'headline-lg-mobile': ['1.75rem', { lineHeight: '1.25', fontWeight: '300' }],
  'headline-md': ['1.75rem', { lineHeight: '1.25', fontWeight: '300' }],
  'headline-md-sm': ['1.5rem', { lineHeight: '1.3', fontWeight: '300' }],
  'headline-sm': ['1.375rem', { lineHeight: '1.3', fontWeight: '400' }],
  'title-md': ['1.125rem', { lineHeight: '1.4', fontWeight: '400' }],
  'body-lg': ['1rem', { lineHeight: '1.7', fontWeight: '400' }],
  'body-md': ['0.9375rem', { lineHeight: '1.65', fontWeight: '400' }],
  'body-sm': ['0.875rem', { lineHeight: '1.6', fontWeight: '400' }],
  'body-xs': ['0.75rem', { lineHeight: '1.375', fontWeight: '400' }],
  'label-md': ['0.9375rem', { lineHeight: '1.2', fontWeight: '500' }],
  'label-sm': ['0.8125rem', { lineHeight: '1.3', fontWeight: '400' }],
  'price-lg': ['1.75rem', { lineHeight: '1.2', fontWeight: '300' }],
  'price-md': ['1rem', { lineHeight: '1.4', fontWeight: '500' }],
  'numeral-display': ['3rem', { lineHeight: '1.1', fontWeight: '300' }],
  'numeral-display-mobile': ['2rem', { lineHeight: '1.1', fontWeight: '300' }],
  'numeral-hero': ['4.5rem', { lineHeight: '1', fontWeight: '600' }],
  'numeral-hero-mobile': ['3.5rem', { lineHeight: '1', fontWeight: '600' }],
};
