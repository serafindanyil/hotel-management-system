export type BonusEntry = { id: string; checkIn: string; checkOut: string; points: number };

export type BonusState = {
  balancePoints: number;
  history: readonly BonusEntry[];
  isPending: boolean;
  isError: boolean;
};
