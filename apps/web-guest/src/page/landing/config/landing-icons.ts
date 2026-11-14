import {
  ArrowRight,
  Bed,
  CalendarDays,
  Flower2,
  Info,
  KeyRound,
  Star,
  Utensils,
  Bus,
} from 'lucide-react';

export const LANDING_ICON_COMPONENTS = {
  calendar: CalendarDays,
  bed: Bed,
  key: KeyRound,
  meals: Utensils,
  shuttle: Bus,
  spa: Flower2,
  info: Info,
  arrow: ArrowRight,
  star: Star,
} as const;

export type LandingIconName = keyof typeof LANDING_ICON_COMPONENTS;
