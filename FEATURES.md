# sentinel-dashboard — Frontend Feature Spec & Build Instructions

The web dashboard from the Sentinel project guide (§4.3), built with **Next.js**
(App Router). Users sign up, register their servers (generating the API token
the agent needs), link their Telegram account, and browse incident history.

## Ground rules (do not violate)

1. **The dashboard is deliberately thin.** The *product* lives in Telegram; this
   exists to make setup self-service and history browsable. Four screens —
   resist making it bigger.
2. **REST only.** Talks JSON to sentinel-monitor's FastAPI (guide: browsers
   don't speak native gRPC; grpc-web needs a proxy — pure friction here).
3. **JWT stays in memory** (module-level store / React context), never in
   localStorage. A page refresh logs you out in v1 — acceptable, and honest
   about the security tradeoff.
4. **No extra state libraries.** Next.js + React + fetch. One small CSS
   approach (Tailwind or CSS modules — pick one, stay with it).

## Stack

Next.js 14+ (App Router, TypeScript), all four screens client-rendered
(`"use client"`) since everything is behind auth and the JWT lives in browser
memory — no server components fetching protected data, no Next.js API routes
(the API is sentinel-monitor). `NEXT_PUBLIC_API_URL` points at the monitor
(`http://localhost:8080` in dev).

## Project layout

```
sentinel-dashboard/
├── app/
│   ├── layout.tsx           # root layout + AuthProvider
│   ├── page.tsx             # redirect: → /servers or /login
│   ├── login/page.tsx       # F2
│   ├── signup/page.tsx      # F2
│   ├── servers/
│   │   ├── page.tsx         # F3 — server list with status dots
│   │   └── [id]/page.tsx    # F5 — server detail / incident timeline
│   └── settings/page.tsx    # F6 — Telegram linking
├── components/
│   ├── StatusDot.tsx        # F3
│   ├── AddServerModal.tsx   # F4
│   ├── IncidentCard.tsx     # F5
│   └── CopyBlock.tsx        # F4 — copy-to-clipboard code block
├── lib/
│   ├── api.ts               # F1 — fetch wrapper (base URL, JWT, errors)
│   ├── auth.tsx             # F2 — AuthProvider, useAuth, route guard
│   └── types.ts             # F1 — API response types
└── .env.local.example       # NEXT_PUBLIC_API_URL
```

---

## Features

### F1 — API client (`lib/api.ts`, `lib/types.ts`)

One typed wrapper around `fetch`: prepends `NEXT_PUBLIC_API_URL`, attaches
`Authorization: Bearer <jwt>` when present, parses JSON, throws a typed
`ApiError` (a 401 anywhere → clear token, redirect to `/login`).

**Build:** `api.get/post<T>(path, body?)` + TypeScript types mirroring the
monitor's Pydantic schemas (`Server`, `Incident`, `TokenResponse`, …). Every
screen goes through this file — no raw `fetch` in components.

### F2 — Auth (`lib/auth.tsx`, `app/login`, `app/signup`)

Signup and login forms → `POST /auth/signup` / `POST /auth/login` → JWT into
an in-memory React context. A `RequireAuth` wrapper (used by the three
protected screens) redirects to `/login` when there's no token.

**Build:** `AuthProvider` with `{ token, user, login(), logout() }`; forms with
plain controlled inputs, inline error display (wrong password, email taken).
Logout button in the shared nav. Nothing fancier — no refresh tokens in v1.

### F3 — Servers list (`app/servers/page.tsx`)

The home screen: every registered server with name, a **live status dot**
(green = heartbeating, red = open incident, grey = no contact), last-heartbeat
time ("42s ago"), and an "Add server" button.

**Build:** `GET /servers`, re-fetch on a 10s interval (`setInterval` +
cleanup — no websockets in v1; polling is fine and honest). `StatusDot` maps
the status string → color + tooltip. Row click → `/servers/[id]`. Empty state
points at "Add server".

### F4 — Add-server flow (`components/AddServerModal.tsx`)

The onboarding money-shot (guide Flow D): name the server → `POST /servers` →
show, **once**, everything needed to go live:

1. the plaintext API token (shown only this once — say so),
2. a ready-to-paste `sentinel.yaml` pre-filled with token + monitor address,
3. the install commands: `npm install -g sentinel-agent && sentinel init &&
   sentinel start`.

**Build:** modal with the three copy-paste blocks (`CopyBlock` with a
clipboard button + "copied ✓" feedback). After closing, the list shows the new
server grey until its first heartbeat turns it green — that color change is
the "setup worked" signal, mention it in the modal.

### F5 — Server detail / incident timeline (`app/servers/[id]/page.tsx`)

Per-server incident history, newest first. Each `IncidentCard`: status emoji +
failure kind + opened/resolved times, the **AI diagnosis** and suggested fix,
and a collapsible evidence slice (monospace `<pre>`, scrollable, truncated).

**Build:** `GET /servers/{id}/incidents`; poll every 10s so an in-progress
incident's status updates while you watch (open → diagnosing → resolved — the
demo's red → green moment). Header repeats the status dot + vitals from the
last heartbeat. Empty state: "No incidents yet — that's good."

### F6 — Settings / Telegram linking (`app/settings/page.tsx`)

One job: connect Telegram. `POST /telegram/link-token` → render the deep link
`https://t.me/<YourBot>?start=<one-time-token>` as a button (and the raw URL
for desktop users). After the user taps it and the bot confirms, the page
shows "Linked ✓" (poll the user's profile every few seconds while the page is
open to catch the change).

**Build:** also show unlink/re-link, and a short explainer of what will happen
("crash alerts and the investigation chat arrive in Telegram").

### F7 — Polish pass

Shared nav (Servers / Settings / Logout), loading and error states on every
fetch (a dead monitor must show "can't reach the API", not a blank page),
relative-time helper ("42s ago", "3h ago"), mobile-usable layout — the demo
audience will look at this next to a phone.

---

## Build order & milestones

Needs sentinel-monitor's REST API (its F11) running on `localhost:8080`. Until
it's ready, point `lib/api.ts` at a stub (a ~30-line `json-server`-style mock
or hardcoded fixtures behind the same interface) so screens can be built in
parallel.

| Step | Build | Milestone — demo before moving on |
|---|---|---|
| 1 | scaffold + F1 | `npx create-next-app` runs; `api.ts` hits the monitor's health/login endpoint from the browser (CORS working) |
| 2 | F2 | signup → login → protected page; refresh logs you out (expected); 401 redirects to /login |
| 3 | F3 | real servers listed; stop an agent → dot goes grey within ~2 min without a manual refresh |
| 4 | F4 | register a server in the UI, paste the generated yaml into a real agent, watch the dot turn green |
| 5 | F5 | break the victim app → incident appears with diagnosis while you watch; dot goes red → (after restart) green |
| 6 | F6 | tap the deep link on your phone → bot says "Linked!" → page flips to "Linked ✓" |
| 7 | F7 | a stranger onboards end-to-end (guide Flow D) in ~5 minutes without help — and without anyone touching the database |

**Done when:** guide §10 item 4 passes — self-service onboarding in 5 minutes —
and the dashboard's red → green status flip works live during the demo script
(§7): `curl victim/break/oom` → alert → "restart it" → "yes" → green.
