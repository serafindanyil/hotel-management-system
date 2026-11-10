const SKELETON_FIELD_KEYS = ['new-password', 'confirm-password'] as const;

export const NewPasswordSkeleton = () => (
  <div aria-hidden className="flex animate-pulse flex-col gap-4">
    <div className="h-12 rounded-sm bg-neutral-100" />
    {SKELETON_FIELD_KEYS.map((key) => (
      <div key={key} className="h-touch-target rounded-sm bg-neutral-100" />
    ))}
  </div>
);
