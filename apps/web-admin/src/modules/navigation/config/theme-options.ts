import type { ThemeOption } from '../types/navigation-types';

import { Monitor, Moon, Sun } from 'lucide-react';

import { THEME_LABELS } from './navigation-copy';

export const THEME_OPTIONS: readonly ThemeOption[] = [
  { value: 'light', label: THEME_LABELS.light, icon: Sun },
  { value: 'dark', label: THEME_LABELS.dark, icon: Moon },
  { value: 'system', label: THEME_LABELS.system, icon: Monitor },
];
