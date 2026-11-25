export type ConfirmActionCopy = {
  title: string;
  description: string;
  confirmLabel: string;
  pendingLabel: string;
  cancelLabel: string;
};

export type ConfirmActionDialogProps = {
  copy: ConfirmActionCopy;
  state: { isOpen: boolean; isPending: boolean };
  actions: { openChange: (open: boolean) => void; confirm: () => void };
  isDestructive?: boolean;
};

export type RowActionItem =
  | { kind: 'link'; label: string; href: string }
  | { kind: 'callback'; label: string; onSelect: () => void }
  | { kind: 'confirm'; label: string; dialog: ConfirmActionDialogProps };

export type RowActionsMenuProps = { items: RowActionItem[] };

export type RowActionMenuItemProps = { item: RowActionItem };
