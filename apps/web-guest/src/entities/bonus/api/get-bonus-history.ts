import type { BonusEntry } from '../types/bonus-view';

import { BONUS_HISTORY_MOCK } from './mock-data';

export const getBonusHistory = (): readonly BonusEntry[] => BONUS_HISTORY_MOCK;
