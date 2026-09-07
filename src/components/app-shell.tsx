"use client";

import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { addDays, format, startOfWeek } from "date-fns";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Inbox,
  MoreVertical,
  RotateCcw,
} from "lucide-react";
import { useMemo, useState } from "react";
import { AgendaView } from "@/components/agenda/agenda-view";
import { InviteInbox } from "@/components/inbox/invite-inbox";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAgendaData } from "@/hooks/use-agenda-data";
import { formatPhoneDisplay } from "@/lib/allowlist";
import { parseSlotId } from "@/lib/agenda-utils";
import type { AgendaViewMode } from "@/lib/types";

type AppShellProps = {
  phone: string;
  onSignOut: () => void;
};

export function AppShell({ phone, onSignOut }: AppShellProps) {
  const {
    invites,
    events,
    ready,
    dismissInvite,
    scheduleInviteAt,
    moveEventTo,
    removeEvent,
    reset,
  } = useAgendaData(phone);

  const [mode, setMode] = useState<AgendaViewMode>("day");
  const [anchor, setAnchor] = useState(() => new Date());
  const [activeDrag, setActiveDrag] = useState<{
    kind: "invite" | "event";
    label: string;
  } | null>(null);
  const [inboxOpen, setInboxOpen] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  const pendingCount = useMemo(
    () => invites.filter((i) => i.status === "pending").length,
    [invites],
  );

  function goToday() {
    setAnchor(new Date());
  }

  function goPrev() {
    setAnchor((d) => addDays(d, mode === "day" ? -1 : -7));
  }

  function goNext() {
    setAnchor((d) => addDays(d, mode === "day" ? 1 : 7));
  }

  function handleDragStart(event: DragStartEvent) {
    const data = event.active.data.current;
    if (!data) return;
    if (data.type === "invite") {
      const invite = invites.find((i) => i.id === data.inviteId);
      setActiveDrag({
        kind: "invite",
        label: invite?.subject ?? "Invite",
      });
    } else if (data.type === "event") {
      const ev = events.find((e) => e.id === data.eventId);
      setActiveDrag({
        kind: "event",
        label: ev?.title ?? "Event",
      });
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveDrag(null);
    const { active, over } = event;
    if (!over) return;

    const slotStart = parseSlotId(String(over.id));
    if (!slotStart) return;

    const data = active.data.current;
    if (!data) return;

    if (data.type === "invite" && typeof data.inviteId === "string") {
      scheduleInviteAt(data.inviteId, slotStart);
      setInboxOpen(false);
    } else if (data.type === "event" && typeof data.eventId === "string") {
      moveEventTo(data.eventId, slotStart);
    }
  }

  if (!ready) {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
        Loading…
      </div>
    );
  }

  const headerLabel =
    mode === "day"
      ? format(anchor, "MMM d, yyyy")
      : `${format(startOfWeek(anchor), "MMM d")} – ${format(addDays(startOfWeek(anchor), 6), "MMM d")}`;

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveDrag(null)}
    >
      <div className="flex h-dvh min-h-0 flex-col bg-background">
        <header className="flex shrink-0 items-center gap-2 border-b border-border px-3 py-2 sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
            <CalendarDays className="hidden size-4 shrink-0 text-muted-foreground sm:block" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold tracking-tight">
                Agenda Inbox
              </p>
              <p className="truncate font-[family-name:var(--font-geist-mono)] text-[10px] text-muted-foreground">
                {formatPhoneDisplay(phone)}
              </p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <Sheet open={inboxOpen} onOpenChange={setInboxOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="lg:hidden"
                  />
                }
              >
                <Inbox className="size-3.5" />
                Inbox
                {pendingCount > 0 && (
                  <span className="ml-1 rounded-md bg-muted px-1.5 font-[family-name:var(--font-geist-mono)] text-[10px]">
                    {pendingCount}
                  </span>
                )}
              </SheetTrigger>
              <SheetContent side="left" className="w-[min(100%,24rem)] p-0">
                <SheetHeader className="sr-only">
                  <SheetTitle>Invites</SheetTitle>
                </SheetHeader>
                <InviteInbox invites={invites} onDismiss={dismissInvite} />
              </SheetContent>
            </Sheet>

            <Tabs
              value={mode}
              onValueChange={(v) => setMode(v as AgendaViewMode)}
            >
              <TabsList>
                <TabsTrigger value="day">Day</TabsTrigger>
                <TabsTrigger value="week">Week</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="hidden items-center gap-1 sm:flex">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={goPrev}
                aria-label="Previous"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={goToday}
              >
                Today
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={goNext}
                aria-label="Next"
              >
                <ChevronRight className="size-4" />
              </Button>
              <span className="ml-1 hidden text-xs text-muted-foreground md:inline">
                {headerLabel}
              </span>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger
                className="inline-flex size-8 items-center justify-center rounded-lg border border-transparent hover:bg-muted"
                aria-label="More actions"
              >
                <MoreVertical className="size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  className="sm:hidden"
                  onClick={goPrev}
                >
                  Previous {mode}
                </DropdownMenuItem>
                <DropdownMenuItem className="sm:hidden" onClick={goToday}>
                  Jump to today
                </DropdownMenuItem>
                <DropdownMenuItem className="sm:hidden" onClick={goNext}>
                  Next {mode}
                </DropdownMenuItem>
                <DropdownMenuSeparator className="sm:hidden" />
                <DropdownMenuItem onClick={reset}>
                  <RotateCcw className="size-3.5" />
                  Reset seed data
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onClick={onSignOut}>
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <div className="flex min-h-0 flex-1">
          <aside className="hidden w-[min(36%,24rem)] shrink-0 lg:block">
            <InviteInbox invites={invites} onDismiss={dismissInvite} />
          </aside>
          <main className="min-w-0 flex-1">
            <AgendaView
              mode={mode}
              anchor={anchor}
              events={events}
              onRemoveEvent={removeEvent}
            />
          </main>
        </div>
      </div>

      <DragOverlay dropAnimation={null}>
        {activeDrag ? (
          <div className="rounded-md border border-border bg-background px-3 py-2 text-sm font-medium shadow-lg">
            {activeDrag.label}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
