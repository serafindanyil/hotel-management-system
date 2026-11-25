'use client';

import type { ImagesUploaderProps } from '@/shared/types';

import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useState } from 'react';

import { addLocalImages, moveItem } from '@/shared/lib';

import { FieldCounter } from '../field';
import { FieldErrorSlot } from '../field-error-slot';
import { SortableUploaderItem } from './sortable-uploader-item';
import { UploaderDropzone } from './uploader-dropzone';

const POINTER_ACTIVATION_DISTANCE = 8;
const REJECTION_ID = 'images-uploader-rejection';

export const ImagesUploader = ({
  value,
  copy,
  acceptAttribute,
  maxImages,
  checkFile,
  onChange,
  disabled = false,
}: ImagesUploaderProps) => {
  const [rejection, setRejection] = useState<string>();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: POINTER_ACTIVATION_DISTANCE } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const isFull = value.length >= maxImages;

  const handleFiles = (files: File[]): void => {
    if (disabled || files.length === 0) return;
    const result = addLocalImages({
      files,
      current: value,
      maxImages,
      limitMessage: copy.limitReached,
      checkFile,
    });
    setRejection(result.message);
    if (result.items.length > value.length) onChange(result.items);
  };

  const handleRemove = (id: string): void => {
    setRejection(undefined);
    onChange(value.filter((item) => item.id !== id));
  };

  const handleDragEnd = ({ active, over }: DragEndEvent): void => {
    if (!over || active.id === over.id) return;
    const fromIndex = value.findIndex((item) => item.id === active.id);
    const toIndex = value.findIndex((item) => item.id === over.id);
    if (fromIndex >= 0 && toIndex >= 0) onChange(moveItem(value, fromIndex, toIndex));
  };

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex items-center justify-between gap-3">
        <FieldCounter length={value.length} maxLength={maxImages} />
        <p className="text-xs text-muted-foreground">{copy.hint}</p>
      </div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis]}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={value.map((item) => item.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="grid gap-2">
            {value.map((item, index) => (
              <SortableUploaderItem
                key={item.id}
                item={item}
                position={index + 1}
                copy={copy}
                isDraggable={value.length > 1}
                disabled={disabled}
                onRemove={handleRemove}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      {!isFull && (
        <UploaderDropzone
          copy={copy}
          acceptAttribute={acceptAttribute}
          disabled={disabled}
          onFiles={handleFiles}
        />
      )}
      <FieldErrorSlot id={REJECTION_ID} message={rejection} />
    </div>
  );
};
