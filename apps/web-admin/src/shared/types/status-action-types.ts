export type StatusActionCopy = {
  withdrawTitle: string;
  restoreTitle: string;
  withdrawDescription: (subject: string) => string;
  restoreDescription: (subject: string) => string;
  withdrawConfirm: string;
  restoreConfirm: string;
  withdrawLabel: string;
  restoreLabel: string;
  cancel: string;
  working: string;
};

export type StatusActionButtonProps = {
  isOnSale: boolean;
  subject: string;
  copy: StatusActionCopy;
  state: { isOpen: boolean; isPending: boolean };
  actions: { openChange: (open: boolean) => void; confirm: () => void };
};

export type StatusBadgeProps = { isOnSale: boolean; onSaleLabel: string; offSaleLabel: string };

export type StatusActionMessages = { withdrawn: string; restored: string };
