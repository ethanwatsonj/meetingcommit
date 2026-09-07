"use client";

import { useCallback, useSyncExternalStore } from "react";
import { isPhoneAllowed, normalizePhone } from "@/lib/allowlist";
import {
  clearSession,
  loadSession,
  saveSession,
} from "@/lib/store";
import type { Session } from "@/lib/types";

let sessionSnapshot: Session | null | undefined;
const listeners = new Set<() => void>();

function getSessionSnapshot(): Session | null {
  if (sessionSnapshot === undefined) {
    sessionSnapshot = loadSession();
  }
  return sessionSnapshot;
}

function getServerSessionSnapshot(): Session | null {
  return null;
}

function emitSession() {
  for (const listener of listeners) listener();
}

function subscribeSession(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setSessionSnapshot(next: Session | null) {
  sessionSnapshot = next;
  if (next) saveSession(next);
  else clearSession();
  emitSession();
}

export function useSession() {
  const session = useSyncExternalStore(
    subscribeSession,
    getSessionSnapshot,
    getServerSessionSnapshot,
  );

  const unlock = useCallback((phoneInput: string): { ok: true } | { ok: false; error: string } => {
    const phone = normalizePhone(phoneInput);
    if (!phone || phone.replace(/\D/g, "").length < 10) {
      return { ok: false, error: "Enter a valid phone number." };
    }
    if (!isPhoneAllowed(phone)) {
      return { ok: false, error: "That number isn’t on the allowlist." };
    }
    setSessionSnapshot({
      phone,
      unlockedAt: new Date().toISOString(),
    });
    return { ok: true };
  }, []);

  const signOut = useCallback(() => {
    setSessionSnapshot(null);
  }, []);

  return { session, ready: true, unlock, signOut };
}
