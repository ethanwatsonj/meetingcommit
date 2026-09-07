import { SEED_INVITES } from "@/lib/seed-invites";
import type { CalendarEvent, Invite, Session } from "@/lib/types";

const SESSION_KEY = "agenda:session";

function invitesKey(phone: string) {
  return `agenda:${phone}:invites`;
}

function eventsKey(phone: string) {
  return `agenda:${phone}:events`;
}

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!canUseStorage()) return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (!canUseStorage()) return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function loadSession(): Session | null {
  return readJson<Session | null>(SESSION_KEY, null);
}

export function saveSession(session: Session) {
  writeJson(SESSION_KEY, session);
}

export function clearSession() {
  if (!canUseStorage()) return;
  localStorage.removeItem(SESSION_KEY);
}

export function loadInvites(phone: string): Invite[] {
  const key = invitesKey(phone);
  if (!canUseStorage()) return structuredClone(SEED_INVITES);
  const existing = localStorage.getItem(key);
  if (!existing) {
    const seeded = structuredClone(SEED_INVITES);
    writeJson(key, seeded);
    return seeded;
  }
  return readJson<Invite[]>(key, structuredClone(SEED_INVITES));
}

export function saveInvites(phone: string, invites: Invite[]) {
  writeJson(invitesKey(phone), invites);
}

export function loadEvents(phone: string): CalendarEvent[] {
  return readJson<CalendarEvent[]>(eventsKey(phone), []);
}

export function saveEvents(phone: string, events: CalendarEvent[]) {
  writeJson(eventsKey(phone), events);
}

export function resetUserData(phone: string) {
  writeJson(invitesKey(phone), structuredClone(SEED_INVITES));
  writeJson(eventsKey(phone), []);
}
