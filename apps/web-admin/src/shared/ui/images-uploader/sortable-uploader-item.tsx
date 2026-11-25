'use client';

import type { SortableUploaderItemProps } from '@/shared/types';

import { formatBytes } from '@/shared/lib';

import { DragAndDropCard } from '../drag-and-drop-card';
import { IMAGE_PREVIEW_SIZE } from './image-preview-size';
import { UploaderImagePreview } from './uploader-image-preview';

const PREVIEW_STYLE = { width: IMAGE_PREVIEW_SIZE, height: IMAGE_PREVIEW_SIZE } as const;

export const SortableUploaderItem = ({
  item,
  position,
  copy,
  isDraggable,
  disabled,
  onRemove,
}: SortableUploaderItemProps) => {
  const label = item.kind === 'remote' ? copy.remoteLabel(position) : item.file.name;

  return (
    <DragAndDropCard
      id={item.id}
      moveLabel={copy.move}
      removeLabel={copy.remove}
      isDraggable={isDraggable}
      disabled={disabled}
      onRemove={() => onRemove(item.id)}
    >
      <div className="flex w-full items-center gap-3 overflow-hidden">
        <div
          style={PREVIEW_STYLE}
          className="relative shrink-0 overflow-hidden rounded-md bg-background ring-1 ring-input ring-inset"
        >
          <UploaderImagePreview item={item} alt={label} errorLabel={copy.previewError} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{label}</p>
          {item.kind === 'local' && (
            <p className="truncate text-xs text-muted-foreground">{formatBytes(item.file.size)}</p>
          )}
        </div>
      </div>
    </DragAndDropCard>
  );
};
