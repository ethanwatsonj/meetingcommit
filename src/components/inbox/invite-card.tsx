"use client";

import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Invite } from "@/lib/types";

type InviteCardProps = {
  invite: Invite;
  selected: boolean;
  onSelect: () => void;
  onDismiss: () => void;
};

export function InviteCard({
  invite,
  selected,
  onSelect,
  onDismiss,
}: InviteCardProps) {
  const canDrag = invite.status === "pending";
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: `invite:${invite.id}`,
      data: { type: "invite", inviteId: invite.id },
      disabled: !canDrag,
    });

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group relative border-b border-border/80 bg-background px-3 py-3 transition-colors",
        selected && "bg-accent/60",
        isDragging && "z-50 opacity-80 shadow-md",
        invite.status === "dismissed" && "opacity-50",
        invite.status === "scheduled" && "bg-muted/40",
      )}
    >
      <div className="flex gap-2">
        {canDrag ? (
          <button
            type="button"
            className="mt-0.5 cursor-pointer touch-none text-muted-foreground hover:text-foreground"
            aria-label="Drag to schedule"
            {...listeners}
            {...attributes}
          >
            <GripVertical className="size-4" />
          </button>
        ) : (
          <span className="mt-0.5 w-4" />
        )}

        <button
          type="button"
          onClick={onSelect}
          className="min-w-0 flex-1 text-left"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="truncate text-sm font-medium text-foreground">
              {invite.from.split("<")[0].trim()}
            </p>
            <span className="shrink-0 font-[family-name:var(--font-geist-mono)] text-[10px] tracking-wide text-muted-foreground uppercase">
              {invite.durationMinutes}m
            </span>
          </div>
          <p className="mt-0.5 truncate text-sm text-foreground/90">
            {invite.subject}
          </p>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {invite.body}
          </p>
          {invite.status !== "pending" && (
            <p className="mt-1.5 text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
              {invite.status}
            </p>
          )}
        </button>
      </div>

      {invite.status === "pending" && (
        <div className="mt-2 flex justify-end gap-1 pl-6">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 text-xs"
            onClick={onDismiss}
          >
            Dismiss
          </Button>
        </div>
      )}
    </div>
  );
}
