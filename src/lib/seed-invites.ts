import type { Invite } from "@/lib/types";

export const SEED_INVITES: Invite[] = [
  {
    id: "inv-1",
    from: "Alex Rivera <alex@northwind.co>",
    subject: "Design sync — product review",
    body: "Can we grab 45 minutes this week to walk through the new dashboard mocks? Happy to flex around your calendar.",
    durationMinutes: 45,
    status: "pending",
  },
  {
    id: "inv-2",
    from: "Jordan Lee <jordan@studio.io>",
    subject: "Coffee + intro",
    body: "In town Thu/Fri — would love a quick 30 on collaboration ideas. Your pick on time.",
    durationMinutes: 30,
    status: "pending",
  },
  {
    id: "inv-3",
    from: "Sam Chen <sam@acme.com>",
    subject: "Q3 planning kickoff",
    body: "Need a full hour with the leads. Agenda attached in thread — mornings preferred.",
    durationMinutes: 60,
    status: "pending",
  },
  {
    id: "inv-4",
    from: "Priya Nair <priya@healthspan.app>",
    subject: "Demo: Agenda Inbox prototype",
    body: "Want to show you a drag-to-schedule flow. 30 minutes is plenty. Anytime after 1pm works.",
    durationMinutes: 30,
    status: "pending",
  },
  {
    id: "inv-5",
    from: "Morgan Blake <morgan@legal.firm>",
    subject: "Contract review call",
    body: "Quick pass on the MSA redlines. Should take about 30–45 minutes.",
    durationMinutes: 45,
    status: "pending",
  },
  {
    id: "inv-6",
    from: "Casey Ortiz <casey@events.co>",
    subject: "Venue walkthrough",
    body: "On-site walkthrough for the spring meetup. Block 90 minutes if you can.",
    durationMinutes: 90,
    status: "pending",
  },
];
