"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Invite } from "@/lib/types";

type InviteDetailProps = {
  invite: Invite;
  onDismiss: () => void;
  onClose: () => void;
};

export function InviteDetail({ invite, onDismiss, onClose }: InviteDetailProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">From</p>
          <p className="truncate text-sm font-medium">{invite.from}</p>
        </div>
        <Button type="button" variant="ghost" size="sm" onClick={onClose}>
          Close
        </Button>
      </div>
      <Separator />
      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        <div>
          <p className="text-xs text-muted-foreground">Subject</p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight">
            {invite.subject}
          </h2>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Suggested length</p>
          <p className="mt-1 text-sm">{invite.durationMinutes} minutes</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Message</p>
          <p className="mt-1 text-sm leading-relaxed whitespace-pre-wrap">
            {invite.body}
          </p>
        </div>
        <p className="rounded-md bg-muted/60 px-3 py-2 text-xs text-muted-foreground">
          Drag this invite onto a day or week time slot to schedule it.
        </p>
      </div>
      {invite.status === "pending" && (
        <div className="border-t border-border p-4">
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={onDismiss}
          >
            Dismiss invite
          </Button>
        </div>
      )}
    </div>
  );
}
