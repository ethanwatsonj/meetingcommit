"use client";

import { format, isSameDay } from "date-fns";
import { DayGrid } from "@/components/agenda/day-grid";
import { WeekGrid } from "@/components/agenda/week-grid";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { AgendaViewMode, CalendarEvent } from "@/lib/types";

type AgendaViewProps = {
  mode: AgendaViewMode;
  anchor: Date;
  events: CalendarEvent[];
  onRemoveEvent: (id: string) => void;
};

export function AgendaView({
  mode,
  anchor,
  events,
  onRemoveEvent,
}: AgendaViewProps) {
  const today = new Date();

  return (
    <div className="flex h-full min-h-0 flex-col bg-background">
      <div className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold tracking-tight">
          {mode === "day"
            ? format(anchor, "EEEE, MMMM d")
            : `Week of ${format(anchor, "MMM d")}`}
        </h2>
        {mode === "day" && isSameDay(anchor, today) && (
          <p className="mt-0.5 text-xs text-muted-foreground">Today</p>
        )}
      </div>

      <ScrollArea className="min-h-0 flex-1">
        <div className="p-4 pt-2">
          {mode === "day" ? (
            <DayGrid
              day={anchor}
              events={events}
              onRemoveEvent={onRemoveEvent}
            />
          ) : (
            <WeekGrid
              anchor={anchor}
              events={events}
              onRemoveEvent={onRemoveEvent}
            />
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
