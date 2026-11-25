'use client';

import { useEffect, useRef } from 'react';

export const useImagePreview = (file: File) => {
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = previewRef.current;
    if (!element) return undefined;

    const url = URL.createObjectURL(file);
    element.style.backgroundImage = `url("${url}")`;

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  return previewRef;
};
