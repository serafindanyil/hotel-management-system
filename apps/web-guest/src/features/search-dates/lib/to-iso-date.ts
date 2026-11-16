export const toIsoDate = (date: Date): string => date.toISOString().slice(0, 10);

export const getTodayIso = (): string => {
  const now = new Date();
  return toIsoDate(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())));
};
