"use client";

import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { PhoneGate } from "@/components/phone-gate";
import { useSession } from "@/hooks/use-session";

export default function HomePage() {
  const { session, unlock, signOut } = useSession();
  const [error, setError] = useState<string | null>(null);

  if (!session) {
    return (
      <PhoneGate
        error={error}
        onUnlock={(phone) => {
          const result = unlock(phone);
          if (!result.ok) {
            setError(result.error);
            return false;
          }
          setError(null);
          return true;
        }}
        onClearError={() => setError(null)}
      />
    );
  }

  return <AppShell phone={session.phone} onSignOut={signOut} />;
}
