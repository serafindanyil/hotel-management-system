'use client';

import { useImagePreview } from '@/shared/lib';

type LocalImagePreviewProps = { file: File; alt: string };

export const LocalImagePreview = ({ file, alt }: LocalImagePreviewProps) => {
  const previewRef = useImagePreview(file);

  return (
    <div
      ref={previewRef}
      role="img"
      aria-label={alt}
      className="h-full w-full bg-cover bg-center"
    />
  );
};
