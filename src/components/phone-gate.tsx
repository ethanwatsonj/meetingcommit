"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type PhoneGateProps = {
  error: string | null;
  onUnlock: (phone: string) => boolean;
  onClearError: () => void;
};

export function PhoneGate({ error, onUnlock, onClearError }: PhoneGateProps) {
  const [phone, setPhone] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onUnlock(phone);
  }

  return (
    <div className="relative flex min-h-full flex-1 items-center justify-center overflow-hidden px-6 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,oklch(0.94_0.02_85),transparent_50%),radial-gradient(ellipse_at_80%_80%,oklch(0.93_0.03_200),transparent_45%),linear-gradient(160deg,oklch(0.98_0.01_90),oklch(0.96_0.015_200))]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:repeating-linear-gradient(0deg,transparent,transparent_23px,oklch(0.7_0_0/0.06)_24px)]"
      />

      <div className="relative w-full max-w-md">
        <p className="mb-3 font-[family-name:var(--font-geist-mono)] text-xs tracking-[0.2em] text-muted-foreground uppercase">
          Closed access
        </p>
        <h1 className="font-[family-name:var(--font-geist-sans)] text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Agenda Inbox
        </h1>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Enter your allowlisted phone number to unlock the invite inbox and
          day/week agenda.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-3">
          <label htmlFor="phone" className="sr-only">
            Phone number
          </label>
          <Input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(555) 123-4567"
            value={phone}
            onChange={(e) => {
              onClearError();
              setPhone(e.target.value);
            }}
            className="h-12 bg-background/80 text-base backdrop-blur-sm"
          />
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">
              Data stays on this device. No SMS code in v1.
            </p>
          )}
          <Button type="submit" className="h-11 w-full">
            Unlock
          </Button>
        </form>
      </div>
    </div>
  );
}
