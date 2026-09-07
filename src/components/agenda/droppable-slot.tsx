"use client";

import { useDroppable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";
import { SLOT_HEIGHT_PX, slotId } from "@/lib/agenda-utils";

type DroppableSlotProps = {
  date: Date;
  hour: number;
  minute: number;
  showLabel?: boolean;
  label?: string;
};

export function DroppableSlot({
  date,
  hour,
  minute,
  showLabel,
  label,
}: DroppableSlotProps) {
  const id = slotId(date, hour, minute);
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "relative border-b border-border/40",
        isOver && "bg-primary/8 ring-1 ring-inset ring-primary/30",
      )}
      style={{ height: SLOT_HEIGHT_PX }}
    >
      {showLabel && label && (
        <span className="absolute -top-2 left-0 w-16 -translate-x-full pr-2 text-right font-[family-name:var(--font-geist-mono)] text-[10px] text-muted-foreground">
          {minute === 0 ? label : ""}
        </span>
      )}
    </div>
  );
}
