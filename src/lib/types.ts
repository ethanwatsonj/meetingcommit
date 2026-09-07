export type InviteStatus = "pending" | "scheduled" | "dismissed";

export type Invite = {
  id: string;
  from: string;
  subject: string;
  body: string;
  durationMinutes: number;
  status: InviteStatus;
  eventId?: string;
  proposedStart?: string;
};

export type CalendarEvent = {
  id: string;
  inviteId?: string;
  title: string;
  start: string;
  end: string;
};

export type Session = {
  phone: string;
  unlockedAt: string;
};

export type AgendaViewMode = "day" | "week";
