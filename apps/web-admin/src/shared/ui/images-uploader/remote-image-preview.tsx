'use client';

import Image from 'next/image';
import { ImageOff } from 'lucide-react';
import { useState } from 'react';

import { IMAGE_PREVIEW_SIZE } from './image-preview-size';

type RemoteImagePreviewProps = { url: string; alt: string; errorLabel: string };

export const RemoteImagePreview = ({ url, alt, errorLabel }: RemoteImagePreviewProps) => {
  const [isFailed, setIsFailed] = useState(false);

  if (isFailed) {
    return (
      <div
        role="img"
        aria-label={`${errorLabel}: ${alt}`}
        className="flex h-full w-full items-center justify-center bg-muted text-destructive"
      >
        <ImageOff className="size-5" aria-hidden />
      </div>
    );
  }

  return (
    <Image
      src={url}
      alt={alt}
      width={IMAGE_PREVIEW_SIZE}
      height={IMAGE_PREVIEW_SIZE}
      className="h-full w-full object-cover"
      onError={() => setIsFailed(true)}
    />
  );
};
