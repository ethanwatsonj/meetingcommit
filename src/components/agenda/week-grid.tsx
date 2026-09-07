"use client";

import { format, isSameDay } from "date-fns";
import { DayGrid } from "@/components/agenda/day-grid";
import { weekDays } from "@/lib/agenda-utils";
import type { CalendarEvent } from "@/lib/types";
import { cn } from "@/lib/utils";

type WeekGridProps = {
  anchor: Date;
  events: CalendarEvent[];
  onRemoveEvent: (id: string) => void;
};

export function WeekGrid({ anchor, events, onRemoveEvent }: WeekGridProps) {
  const days = weekDays(anchor);
  const today = new Date();

  return (
    <div className="flex min-h-0 min-w-[640px] flex-1 flex-col">
      <div className="ml-16 grid grid-cols-7 border-b border-border">
        {days.map((day) => (
          <div
            key={day.toISOString()}
            className={cn(
              "px-1 py-2 text-center",
              isSameDay(day, today) && "bg-accent/50",
            )}
          >
            <p className="font-[family-name:var(--font-geist-mono)] text-[10px] tracking-wide text-muted-foreground uppercase">
              {format(day, "EEE")}
            </p>
            <p
              className={cn(
                "mt-0.5 text-sm font-semibold",
                isSameDay(day, today) && "text-primary",
              )}
            >
              {format(day, "d")}
            </p>
          </div>
        ))}
      </div>
      <div className="flex min-h-0 flex-1 overflow-auto">
        <div className="flex w-full">
          {days.map((day, index) => (
            <div
              key={day.toISOString()}
              className={cn(
                "min-w-0 flex-1 border-r border-border/60 last:border-r-0",
                isSameDay(day, today) && "bg-accent/20",
              )}
            >
              <DayGrid
                day={day}
                events={events}
                showLabels={index === 0}
                compact
                onRemoveEvent={onRemoveEvent}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
