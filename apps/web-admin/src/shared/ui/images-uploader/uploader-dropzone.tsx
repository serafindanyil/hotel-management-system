'use client';

import type { ChangeEvent, DragEvent } from 'react';
import type { UploaderDropzoneProps } from '@/shared/types';

import { Upload } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/shared/lib';

export const UploaderDropzone = ({
  copy,
  acceptAttribute,
  disabled,
  onFiles,
}: UploaderDropzoneProps) => {
  const [isDragActive, setIsDragActive] = useState(false);

  const handleDragOver = (event: DragEvent<HTMLLabelElement>): void => {
    if (disabled) return;
    event.preventDefault();
    setIsDragActive(true);
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>): void => {
    event.preventDefault();
    setIsDragActive(false);
    if (!disabled) onFiles(Array.from(event.dataTransfer.files));
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const files = Array.from(event.currentTarget.files ?? []);
    event.currentTarget.value = '';
    onFiles(files);
  };

  return (
    <label
      data-slot="uploader-dropzone"
      aria-disabled={disabled}
      onDragEnter={handleDragOver}
      onDragOver={handleDragOver}
      onDragLeave={() => setIsDragActive(false)}
      onDrop={handleDrop}
      className={cn(
        'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-input px-4 py-8 text-center text-sm has-focus-visible:ring-3 has-focus-visible:ring-ring/50',
        isDragActive && 'bg-muted',
        disabled && 'pointer-events-none opacity-60',
      )}
    >
      <Upload className="size-6 text-muted-foreground" aria-hidden />
      <span>
        {copy.dropzoneText}{' '}
        <span className="font-medium text-primary underline-offset-4 hover:underline">
          {copy.dropzoneAction}
        </span>{' '}
        {copy.dropzoneSuffix}
      </span>
      <input
        type="file"
        multiple
        accept={acceptAttribute}
        disabled={disabled}
        onChange={handleInputChange}
        className="sr-only"
      />
    </label>
  );
};
