import type {
  BookingDetailsResponse,
  BookingHistoryEntryResponse,
  BookingServiceResponse,
} from '@/shared/types';

export type BookingDetailsDto = BookingDetailsResponse;

export type BookingHistoryAction = BookingHistoryEntryResponse['action'];

export type BookingHistoryRole = BookingHistoryEntryResponse['actorRole'];

export type BookingServiceUnit = BookingServiceResponse['unit'];

export type BookingFact = { label: string; value: string };

export type BookingServiceRow = {
  key: string;
  name: string;
  unitPrice: string;
  amount: string;
};

export type BookingHistoryRow = {
  key: string;
  action: string;
  role: string;
  actorId: string;
  at: string;
};

export type BookingDetailsView = {
  id: string;
  title: string;
  status: string;
  facts: BookingFact[];
  services: BookingServiceRow[];
  history: BookingHistoryRow[];
};
