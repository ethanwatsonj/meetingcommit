"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  buildEventTimes,
  createId,
  eventDurationMinutes,
} from "@/lib/agenda-utils";
import {
  loadEvents,
  loadInvites,
  resetUserData,
  saveEvents,
  saveInvites,
} from "@/lib/store";
import type { CalendarEvent, Invite } from "@/lib/types";

type AgendaSnapshot = {
  invites: Invite[];
  events: CalendarEvent[];
};

const cache = new Map<string, AgendaSnapshot>();
const listeners = new Map<string, Set<() => void>>();

function ensurePhone(phone: string): AgendaSnapshot {
  let snap = cache.get(phone);
  if (!snap) {
    snap = {
      invites: loadInvites(phone),
      events: loadEvents(phone),
    };
    cache.set(phone, snap);
  }
  return snap;
}

function emit(phone: string) {
  const set = listeners.get(phone);
  if (!set) return;
  for (const listener of set) listener();
}

function subscribe(phone: string, listener: () => void) {
  let set = listeners.get(phone);
  if (!set) {
    set = new Set();
    listeners.set(phone, set);
  }
  set.add(listener);
  return () => {
    set?.delete(listener);
  };
}

function writeInvites(phone: string, invites: Invite[]) {
  const prev = ensurePhone(phone);
  cache.set(phone, { ...prev, invites });
  saveInvites(phone, invites);
  emit(phone);
}

function writeEvents(phone: string, events: CalendarEvent[]) {
  const prev = ensurePhone(phone);
  cache.set(phone, { ...prev, events });
  saveEvents(phone, events);
  emit(phone);
}

const EMPTY: AgendaSnapshot = { invites: [], events: [] };

export function useAgendaData(phone: string | null) {
  const subscribePhone = useCallback(
    (listener: () => void) => {
      if (!phone) return () => {};
      return subscribe(phone, listener);
    },
    [phone],
  );

  const getSnapshot = useCallback(() => {
    if (!phone) return EMPTY;
    return ensurePhone(phone);
  }, [phone]);

  const snapshot = useSyncExternalStore(
    subscribePhone,
    getSnapshot,
    () => EMPTY,
  );

  const dismissInvite = useCallback(
    (inviteId: string) => {
      if (!phone) return;
      const { invites } = ensurePhone(phone);
      writeInvites(
        phone,
        invites.map((inv) =>
          inv.id === inviteId ? { ...inv, status: "dismissed" as const } : inv,
        ),
      );
    },
    [phone],
  );

  const scheduleInviteAt = useCallback(
    (inviteId: string, slotStart: Date) => {
      if (!phone) return;
      const { invites, events } = ensurePhone(phone);
      const invite = invites.find((i) => i.id === inviteId);
      if (!invite || invite.status !== "pending") return;

      const { start, end } = buildEventTimes(slotStart, invite.durationMinutes);
      const eventId = createId("evt");
      const event: CalendarEvent = {
        id: eventId,
        inviteId: invite.id,
        title: invite.subject,
        start,
        end,
      };

      writeEvents(phone, [...events, event]);
      writeInvites(
        phone,
        invites.map((inv) =>
          inv.id === inviteId
            ? { ...inv, status: "scheduled" as const, eventId }
            : inv,
        ),
      );
    },
    [phone],
  );

  const moveEventTo = useCallback(
    (eventId: string, slotStart: Date) => {
      if (!phone) return;
      const { events } = ensurePhone(phone);
      const event = events.find((e) => e.id === eventId);
      if (!event) return;
      const duration = eventDurationMinutes(event);
      const { start, end } = buildEventTimes(slotStart, duration);
      writeEvents(
        phone,
        events.map((e) => (e.id === eventId ? { ...e, start, end } : e)),
      );
    },
    [phone],
  );

  const removeEvent = useCallback(
    (eventId: string) => {
      if (!phone) return;
      const { invites, events } = ensurePhone(phone);
      const event = events.find((e) => e.id === eventId);
      writeEvents(
        phone,
        events.filter((e) => e.id !== eventId),
      );
      if (event?.inviteId) {
        writeInvites(
          phone,
          invites.map((inv) =>
            inv.id === event.inviteId
              ? {
                  ...inv,
                  status: "pending" as const,
                  eventId: undefined,
                }
              : inv,
          ),
        );
      }
    },
    [phone],
  );

  const reset = useCallback(() => {
    if (!phone) return;
    resetUserData(phone);
    cache.set(phone, {
      invites: loadInvites(phone),
      events: loadEvents(phone),
    });
    emit(phone);
  }, [phone]);

  const getInvite = useCallback(
    (id: string) => snapshot.invites.find((i) => i.id === id),
    [snapshot.invites],
  );

  return useMemo(
    () => ({
      invites: snapshot.invites,
      events: snapshot.events,
      ready: phone !== null,
      dismissInvite,
      scheduleInviteAt,
      moveEventTo,
      removeEvent,
      reset,
      getInvite,
    }),
    [
      snapshot.invites,
      snapshot.events,
      phone,
      dismissInvite,
      scheduleInviteAt,
      moveEventTo,
      removeEvent,
      reset,
      getInvite,
    ],
  );
}
