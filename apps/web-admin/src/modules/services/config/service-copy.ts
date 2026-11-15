export const SERVICES_COPY = {
  title: 'Services',
  newService: 'New service',
  loading: 'Loading services…',
  empty: 'No services yet.',
  errorTitle: 'Something went wrong. Please try again.',
  retry: 'Try again',
  columns: {
    name: 'Name',
    kind: 'Type',
    price: 'Price',
    status: 'Status',
    actions: 'Actions',
  },
  edit: 'Edit',
  onSale: 'On sale',
  offSale: 'Off sale',
} as const;

export const SERVICE_FORM_COPY = {
  createTitle: 'New service',
  editTitle: 'Edit service',
  description: 'Set the name, type, price and pricing unit of the service.',
  name: 'Name',
  kind: 'Type',
  price: 'Price, UAH',
  unit: 'Pricing unit',
  create: 'Create',
  creating: 'Creating…',
  save: 'Save',
  saving: 'Saving…',
  cancel: 'Cancel',
} as const;

export const SERVICE_VALIDATION_MESSAGES = {
  priceInvalid: 'Enter the price in hryvnias, like 300 or 300.50.',
} as const;

export const SERVICE_STATUS_COPY = {
  withdrawTitle: 'Withdraw this service?',
  restoreTitle: 'Restore this service?',
  withdrawDescription: (name: string) =>
    `${name} disappears from the guest catalog until you restore it.`,
  restoreDescription: (name: string) => `${name} returns to the guest catalog.`,
  cancel: 'Cancel',
  withdrawLabel: 'Withdraw',
  restoreLabel: 'Restore',
  withdrawConfirm: 'Withdraw',
  restoreConfirm: 'Restore',
  working: 'Working…',
} as const;

export const SERVICE_ERROR_FALLBACK = 'Something went wrong. Please try again.';
