"use client";

import { useMemo, useState } from "react";
import { Inbox } from "lucide-react";
import { InviteCard } from "@/components/inbox/invite-card";
import { InviteDetail } from "@/components/inbox/invite-detail";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { Invite } from "@/lib/types";

type InviteInboxProps = {
  invites: Invite[];
  onDismiss: (id: string) => void;
};

export function InviteInbox({ invites, onDismiss }: InviteInboxProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const pending = useMemo(
    () => invites.filter((i) => i.status === "pending"),
    [invites],
  );
  const other = useMemo(
    () => invites.filter((i) => i.status !== "pending"),
    [invites],
  );
  const selected = invites.find((i) => i.id === selectedId) ?? null;

  function selectInvite(id: string) {
    setSelectedId(id);
    setDetailOpen(true);
  }

  return (
    <div className="flex h-full min-h-0 flex-col border-r border-border bg-background">
      <div className="flex items-center gap-2 px-4 py-3">
        <Inbox className="size-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold tracking-tight">Invites</h2>
        <span className="ml-auto font-[family-name:var(--font-geist-mono)] text-xs text-muted-foreground">
          {pending.length} open
        </span>
      </div>
      <Separator />

      <ScrollArea className="min-h-0 flex-1">
        {pending.length === 0 && other.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {pending.length === 0 && (
              <p className="px-4 py-6 text-center text-sm text-muted-foreground">
                No pending invites. Drag done — or reset seed data from the
                menu.
              </p>
            )}
            {pending.map((invite) => (
              <InviteCard
                key={invite.id}
                invite={invite}
                selected={selectedId === invite.id}
                onSelect={() => selectInvite(invite.id)}
                onDismiss={() => onDismiss(invite.id)}
              />
            ))}
            {other.length > 0 && (
              <>
                <p className="bg-muted/40 px-4 py-2 text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                  Settled
                </p>
                {other.map((invite) => (
                  <InviteCard
                    key={invite.id}
                    invite={invite}
                    selected={selectedId === invite.id}
                    onSelect={() => selectInvite(invite.id)}
                    onDismiss={() => onDismiss(invite.id)}
                  />
                ))}
              </>
            )}
          </>
        )}
      </ScrollArea>

      <Sheet open={detailOpen && !!selected} onOpenChange={setDetailOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Invite detail</SheetTitle>
          </SheetHeader>
          {selected && (
            <InviteDetail
              invite={selected}
              onClose={() => setDetailOpen(false)}
              onDismiss={() => {
                onDismiss(selected.id);
                setDetailOpen(false);
              }}
            />
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <Inbox className="mb-3 size-8 text-muted-foreground/50" />
      <p className="text-sm font-medium">Inbox clear</p>
      <p className="mt-1 text-xs text-muted-foreground">
        Seeded invites will show here when you reset data.
      </p>
    </div>
  );
}
