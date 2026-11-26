import { ROOM_DESCRIPTION_MAX_LENGTH, ROOM_PEOPLE_RANGE } from './room-form-rules';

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
  tableLabel: 'Rooms',
  edit: 'Edit',
  onSale: 'On sale',
  offSale: 'Off sale',
} as const;

export const ROOM_FORM_COPY = {
  createTitle: 'New room',
  editTitle: 'Edit room',
  backToRooms: 'Back to rooms',
  formTitle: 'Room details',
  formDescription: 'The number, category, price, capacity, amenities and description.',
  loading: 'Loading the room…',
  notFound: 'This room does not exist.',
  number: 'Number',
  category: 'Category',
  price: 'Price per night, UAH',
  capacity: 'Guests',
  beds: 'Beds',
  amenities: 'Amenities',
  description: 'Description',
  create: 'Create room',
} as const;

export const ROOM_NOTICE_COPY = {
  created: (number: string) => `Room ${number} created.`,
  saved: (number: string) => `Room ${number} saved.`,
  withdrawn: (number: string) => `Room ${number} withdrawn.`,
  restored: (number: string) => `Room ${number} back on sale.`,
  photosSaved: (number: string) => `Photos of room ${number} saved.`,
} as const;

export const ROOM_VALIDATION_MESSAGES = {
  numberRequired: 'Enter a room number.',
  numberInvalid: 'Use 1 to 10 letters, digits or hyphens.',
  descriptionRequired: 'Enter a description.',
  descriptionTooLong: `Use at most ${ROOM_DESCRIPTION_MAX_LENGTH} characters.`,
  priceInvalid: 'Enter the price in hryvnias, like 1500 or 1500.50.',
  priceRange: 'Enter a price from 0.01 to 100000 hryvnias.',
  wholeNumber: 'Enter a whole number.',
  peopleRange: `Enter a number from ${ROOM_PEOPLE_RANGE.min} to ${ROOM_PEOPLE_RANGE.max}.`,
  amenitiesRepeated: 'Choose each amenity once.',
} as const;

export const ROOM_STATUS_COPY = {
  withdrawTitle: 'Withdraw this room?',
  restoreTitle: 'Return this room to sale?',
  withdrawDescription: (number: string) =>
    `Room ${number} disappears from the guest catalog until you restore it.`,
  restoreDescription: (number: string) => `Room ${number} returns to the guest catalog.`,
  cancel: 'Cancel',
  withdrawLabel: 'Withdraw',
  restoreLabel: 'Return to sale',
  withdrawConfirm: 'Withdraw',
  restoreConfirm: 'Return to sale',
  working: 'Working…',
} as const;

export const ROOM_ERROR_FALLBACK = 'Something went wrong. Please try again.';

export const ROOM_PHOTO_COPY = {
  title: 'Photos',
  description: 'Drag photos to set their order. Changes apply when you save.',
  hint: 'Up to 5 MB each · JPEG, PNG or WebP',
  dropzoneText: 'Drop photos here or',
  dropzoneAction: 'choose files',
  dropzoneSuffix: 'to add them',
  move: 'Move photo',
  remove: 'Remove photo',
  previewError: 'The photo could not be shown',
  limitReached: 'A room holds at most 10 photos.',
  tooLarge: 'Choose a photo of at most 5 MB.',
  wrongType: 'Choose a JPEG, PNG or WebP photo.',
  staleSet:
    "The room's photos changed meanwhile. The latest photos are shown; arrange them and save again.",
  reloadFailedSaved: 'Saved, but the photos could not be reloaded. Reload the page.',
  reloadFailed: 'The photos could not be reloaded. Reload the page.',
  remoteLabel: (position: number) => `Photo ${position}`,
} as const;

export const ROOM_EDITOR_COPY = {
  tabsLabel: 'Room sections',
  details: 'Details',
  photos: 'Photos',
  saleStatus: 'Sale status',
  saleStatusDescription: 'Withdrawn rooms are hidden from the guest catalog.',
} as const;
