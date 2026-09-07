import {
  addDays,
  addMinutes,
  differenceInMinutes,
  format,
  isSameDay,
  parseISO,
  startOfDay,
  startOfWeek,
} from "date-fns";
import type { CalendarEvent } from "@/lib/types";

export const DAY_START_HOUR = 8;
export const DAY_END_HOUR = 20;
export const SLOT_MINUTES = 30;
export const SLOT_HEIGHT_PX = 48;

export function slotsForDay(): { hour: number; minute: number }[] {
  const slots: { hour: number; minute: number }[] = [];
  for (let hour = DAY_START_HOUR; hour < DAY_END_HOUR; hour++) {
    slots.push({ hour, minute: 0 });
    slots.push({ hour, minute: 30 });
  }
  return slots;
}

export function slotId(date: Date, hour: number, minute: number): string {
  const d = startOfDay(date);
  return `slot:${format(d, "yyyy-MM-dd")}:${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function parseSlotId(id: string): Date | null {
  if (!id.startsWith("slot:")) return null;
  const parts = id.split(":");
  // slot:yyyy-MM-dd:HH:mm
  if (parts.length !== 4) return null;
  const [, datePart, hour, minute] = parts;
  return parseISO(`${datePart}T${hour}:${minute}:00`);
}

export function weekDays(anchor: Date): Date[] {
  const start = startOfWeek(anchor, { weekStartsOn: 0 });
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

export function formatSlotLabel(hour: number, minute: number): string {
  const d = new Date();
  d.setHours(hour, minute, 0, 0);
  return format(d, "h:mm a");
}

export function eventDurationMinutes(event: CalendarEvent): number {
  return Math.max(
    SLOT_MINUTES,
    differenceInMinutes(parseISO(event.end), parseISO(event.start)),
  );
}

export function eventTopPx(event: CalendarEvent, day: Date): number | null {
  const start = parseISO(event.start);
  if (!isSameDay(start, day)) return null;
  const minutesFromStart =
    start.getHours() * 60 +
    start.getMinutes() -
    DAY_START_HOUR * 60;
  if (minutesFromStart < 0) return 0;
  return (minutesFromStart / SLOT_MINUTES) * SLOT_HEIGHT_PX;
}

export function eventHeightPx(event: CalendarEvent): number {
  const minutes = eventDurationMinutes(event);
  return Math.max(SLOT_HEIGHT_PX / 2, (minutes / SLOT_MINUTES) * SLOT_HEIGHT_PX);
}

export function buildEventTimes(
  slotStart: Date,
  durationMinutes: number,
): { start: string; end: string } {
  const end = addMinutes(slotStart, durationMinutes);
  return { start: slotStart.toISOString(), end: end.toISOString() };
}

export function gridHeightPx(): number {
  return slotsForDay().length * SLOT_HEIGHT_PX;
}

export function createId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}
