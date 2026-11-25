import { toast } from 'sonner';

export const notifyLoading = (message: string): string | number => toast.loading(message);

export const notifySuccess = (message: string, id?: string | number): void => {
  toast.success(message, { id });
};

export const notifyError = (message: string, id?: string | number): void => {
  toast.error(message, { id });
};
