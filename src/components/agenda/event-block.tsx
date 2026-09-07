"use client";

import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { format, parseISO } from "date-fns";
import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { CalendarEvent } from "@/lib/types";

type EventBlockProps = {
  event: CalendarEvent;
  top: number;
  height: number;
  compact?: boolean;
  onRemove: () => void;
};

export function EventBlock({
  event,
  top,
  height,
  compact,
  onRemove,
}: EventBlockProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: `event:${event.id}`,
      data: { type: "event", eventId: event.id },
    });

  const style = {
    top,
    height: Math.max(height - 2, 18),
    transform: transform ? CSS.Translate.toString(transform) : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "absolute right-1 left-1 z-10 overflow-hidden rounded-md border border-primary/20 bg-primary text-primary-foreground shadow-sm",
        isDragging && "z-50 opacity-90 shadow-lg",
        compact && "left-0.5 right-0.5",
      )}
    >
      <div className="flex h-full items-start gap-1 px-1.5 py-1">
        <button
          type="button"
          className="min-w-0 flex-1 cursor-pointer touch-none text-left"
          {...listeners}
          {...attributes}
        >
          <p className="truncate text-[11px] font-medium leading-tight">
            {event.title}
          </p>
          {!compact && height > 36 && (
            <p className="mt-0.5 truncate text-[10px] opacity-80">
              {format(parseISO(event.start), "h:mm a")} –{" "}
              {format(parseISO(event.end), "h:mm a")}
            </p>
          )}
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger
            className="inline-flex size-5 shrink-0 items-center justify-center rounded-md text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground"
            onClick={(e) => e.stopPropagation()}
          >
            <MoreHorizontal className="size-3" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem variant="destructive" onClick={onRemove}>
              Remove & return to inbox
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
