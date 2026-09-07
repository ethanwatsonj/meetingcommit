# Agenda Inbox

Closed, phone-gated invite inbox with a day/week agenda. Drag pending invites onto time slots to schedule them. Local-first: session and data live in the browser (`localStorage`).

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- shadcn/ui
- @dnd-kit (drag invites/events)
- date-fns

## Setup

```bash
npm install
cp .env.example .env.local
```

Set allowlisted phones in `.env.local`:

```bash
NEXT_PUBLIC_ALLOWED_PHONES=+15551234567,+15557654321
```

If `NEXT_PUBLIC_ALLOWED_PHONES` is empty, any valid-looking US number unlocks the app (handy for local demos).

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it works

1. Enter an allowlisted phone number (no SMS OTP in v1).
2. Seeded invites appear in the inbox.
3. Drag an invite onto a day or week slot to create a calendar event.
4. Drag events between slots to reschedule; remove an event to return the invite to pending.
5. Use the menu to reset seed data or sign out.

Data keys are namespaced by phone (`agenda:{phone}:invites`, `agenda:{phone}:events`).

## Deploy on Vercel

1. Push the repo and import the project in Vercel.
2. Add env var `NEXT_PUBLIC_ALLOWED_PHONES` with your comma-separated allowlist.
3. Deploy. Framework preset: Next.js.

No database or auth provider is required for this MVP.
