export const ROOMS_COPY = {
  title: 'Rooms',
  newRoom: 'New room',
  loading: 'Loading rooms…',
  empty: 'There are no rooms yet.',
  errorTitle: 'Something went wrong. Please try again.',
  retry: 'Try again',
  columns: {
    number: 'Number',
    category: 'Category',
    price: 'Price per night',
    capacity: 'Guests',
    beds: 'Beds',
    status: 'Status',
    actions: 'Actions',
  },
  edit: 'Edit',
  onSale: 'On sale',
  offSale: 'Off sale',
} as const;

export const ROOM_FORM_COPY = {
  createTitle: 'New room',
  editTitle: 'Edit room',
  backToRooms: 'Back to rooms',
  loading: 'Loading the room…',
  notFound: 'This room does not exist.',
  number: 'Number',
  category: 'Category',
  price: 'Price per night, UAH',
  capacity: 'Guests',
  beds: 'Beds',
  amenities: 'Amenities',
  description: 'Description',
  create: 'Create',
  creating: 'Creating…',
  save: 'Save',
  saving: 'Saving…',
  saved: 'Room saved.',
} as const;

export const ROOM_VALIDATION_MESSAGES = {
  priceInvalid: 'Enter the price in hryvnias, like 1500 or 1500.50.',
  wholeNumber: 'Enter a whole number.',
} as const;

export const ROOM_STATUS_COPY = {
  withdrawTitle: 'Withdraw this room?',
  restoreTitle: 'Restore this room?',
  withdrawDescription: (number: string) =>
    `Room ${number} disappears from the guest catalog until you restore it.`,
  restoreDescription: (number: string) => `Room ${number} returns to the guest catalog.`,
  cancel: 'Cancel',
  withdrawLabel: 'Withdraw',
  restoreLabel: 'Restore',
  withdrawConfirm: 'Withdraw',
  restoreConfirm: 'Restore',
  working: 'Working…',
} as const;

export const ROOM_ERROR_FALLBACK = 'Something went wrong. Please try again.';

export const ROOM_PHOTO_COPY = {
  title: 'Photos',
  empty: 'This room has no photos yet.',
  upload: 'Upload a photo',
  uploading: 'Uploading…',
  limitReached: 'A room holds at most 10 photos.',
  retry: 'Try again',
  remove: 'Remove',
  removing: 'Removing…',
  cancel: 'Cancel',
  removeTitle: 'Remove this photo?',
  removeDescription: 'The photo disappears from the room page for guests.',
  tooLarge: 'Choose a photo of at most 5 MB.',
  wrongType: 'Choose a JPEG, PNG or WebP photo.',
  alt: (position: number) => `Room photo ${position}`,
} as const;
