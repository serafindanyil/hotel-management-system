import type { ResultPanelIconProps } from '../types/auth-ui-props';

const ICON_PATHS = {
  mail: ['M3 6h18v12H3z', 'M3 7l9 7 9-7'],
  check: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M8 12.5l3 3 5-6'],
} as const satisfies Record<ResultPanelIconProps['icon'], readonly string[]>;

export const ResultPanelIcon = ({ icon }: ResultPanelIconProps) => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-10 text-primary-300"
  >
    {ICON_PATHS[icon].map((path) => (
      <path key={path} d={path} />
    ))}
  </svg>
);
