import { Loader2Icon } from 'lucide-react';

export const LoadingState = ({ label }: { label: string }) => (
  <div role="status" className="flex items-center gap-2 text-muted-foreground">
    <Loader2Icon aria-hidden className="size-5 animate-spin" />
    <span>{label}</span>
  </div>
);
