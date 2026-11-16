import { getBonusHistory } from '../api/get-bonus-history';
import { sumBonusPoints } from '../lib/sum-bonus-points';

export const useBonus = () => {
  const history = getBonusHistory();
  return { state: { balancePoints: sumBonusPoints(history), history } };
};
