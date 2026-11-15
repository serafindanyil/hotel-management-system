import { toast } from 'sonner';

export const notifySuccess = (message: string): void => {
  toast.success(message);
};

export const notifyError = (message: string): void => {
  toast.error(message);
};
