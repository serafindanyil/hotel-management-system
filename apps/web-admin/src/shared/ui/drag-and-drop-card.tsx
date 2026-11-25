'use client';

import type { CSSProperties } from 'react';
import type { DragAndDropCardProps } from '@/shared/types';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, X } from 'lucide-react';

import { cn } from '@/shared/lib';

import { Button } from './button';

export const DragAndDropCard = ({
  id,
  children,
  moveLabel,
  removeLabel,
  onRemove,
  isDraggable = true,
  disabled = false,
}: DragAndDropCardProps) => {
  const canDrag = isDraggable && !disabled;
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: !canDrag,
  });
  const dragStyle: CSSProperties = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div
      ref={setNodeRef}
      style={dragStyle}
      data-slot="uploader-item"
      data-item-id={id}
      className={cn(
        'relative flex w-full min-w-0 items-center gap-3 rounded-lg bg-muted p-3',
        isDragging && 'z-10 opacity-70',
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className={cn(
          'text-muted-foreground aria-disabled:opacity-50',
          canDrag ? 'cursor-grab active:cursor-grabbing' : 'cursor-not-allowed',
        )}
        aria-label={moveLabel}
        {...attributes}
        {...listeners}
      >
        <GripVertical aria-hidden />
      </Button>
      <div className="min-w-0 flex-1 overflow-hidden">{children}</div>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className="text-muted-foreground hover:text-foreground"
        aria-label={removeLabel}
        disabled={disabled}
        onClick={onRemove}
      >
        <X aria-hidden />
      </Button>
    </div>
  );
};
