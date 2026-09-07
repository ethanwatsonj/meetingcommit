"use client";

import { isSameDay, parseISO } from "date-fns";
import { DroppableSlot } from "@/components/agenda/droppable-slot";
import { EventBlock } from "@/components/agenda/event-block";
import {
  eventHeightPx,
  eventTopPx,
  formatSlotLabel,
  gridHeightPx,
  slotsForDay,
} from "@/lib/agenda-utils";
import type { CalendarEvent } from "@/lib/types";

type DayGridProps = {
  day: Date;
  events: CalendarEvent[];
  showLabels?: boolean;
  compact?: boolean;
  onRemoveEvent: (id: string) => void;
};

export function DayGrid({
  day,
  events,
  showLabels = true,
  compact = false,
  onRemoveEvent,
}: DayGridProps) {
  const slots = slotsForDay();
  const dayEvents = events.filter((e) => isSameDay(parseISO(e.start), day));

  return (
    <div className="relative min-w-0 flex-1">
      <div
        className={showLabels ? "ml-16" : "ml-0"}
        style={{ height: gridHeightPx() }}
      >
        {slots.map(({ hour, minute }) => (
          <DroppableSlot
            key={`${hour}:${minute}`}
            date={day}
            hour={hour}
            minute={minute}
            showLabel={showLabels}
            label={formatSlotLabel(hour, minute)}
          />
        ))}

        {dayEvents.map((event) => {
          const top = eventTopPx(event, day);
          if (top === null) return null;
          return (
            <EventBlock
              key={event.id}
              event={event}
              top={top}
              height={eventHeightPx(event)}
              compact={compact}
              onRemove={() => onRemoveEvent(event.id)}
            />
          );
        })}
      </div>
    </div>
  );
}
