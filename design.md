# Contractor Copilot — Design & Architecture (read me first)

> **This file is the source of truth for *how* the project is built and *why*.**
> Before adding a feature, changing structure, or renaming things, skim this and
> keep it updated. If a decision isn't written here, it isn't decided.

- **What it is:** a **vision demo** of an AI "office manager" for small
  contractors. It exists to put a clickable story in front of potential
  customers and see what they react to — not to be a finished product.
- **What we're validating:** does the "it learns how *you* price" idea make
  contractors light up? (See the demo script at the bottom.)
- **Companion docs:** [`PRODUCT.md`](./PRODUCT.md) is the product plan (problem,
  who, roadmap, integration); [`FAKE_VS_REAL.md`](./FAKE_VS_REAL.md) tracks
  exactly which parts are real vs. simulated, and how to swap each fake for a
  real backend.

---

## Design principles (decided — change deliberately)

1. **One knob, one place.** Every tunable value — numbers, copy, feature flags,
   timings — lives in [`src/lib/config.ts`](./src/lib/config.ts). Components read
   config; they don't hardcode. Changing the pitch or the contingency rate is a
   one-line edit.
2. **The UI never talks to "AI" directly.** All intelligence sits behind service
   interfaces in [`src/lib/services/types.ts`](./src/lib/services/types.ts). The
   app imports `services` from `@/lib/services` and never knows if results are
   real or faked. **This is the seam that makes the demo productionizable.**
3. **Fake loudly, not silently.** Anything simulated is (a) marked in the UI with
   `<FakeTag/>` and (b) listed in `FAKE_VS_REAL.md`. Honesty in the demo doubles
   as a to-do list for production.
4. **One job per file.** Each file has a header comment stating its purpose. If a
   file starts doing two things, split it.
5. **Pure logic stays pure.** Math/transform helpers (e.g.
   [`src/lib/estimate.ts`](./src/lib/estimate.ts)) have no React and no I/O, so
   they're trivial to read and test.
6. **Debuggable by default.** A gated logger (`lib/debug.ts`) and an on-screen
   Activity feed make every action observable.
7. **Boring, legible code over clever code.** This will be handed to other devs
   (and customers' technical advisors). Optimize for "obvious".

---

## Architecture at a glance

```
src/
├─ app/                      # Next.js App Router (one folder per route)
│  ├─ layout.tsx             # Root shell: fonts, <DemoProvider>, <AppShell>
│  ├─ page.tsx               # "/"          → Dashboard
│  ├─ estimate/page.tsx      # "/estimate"  → Demo Flow 1: Voice → Estimate
│  ├─ follow-up/page.tsx     # "/follow-up" → Demo Flow 2: Follow-up Assistant
│  └─ globals.css            # Theme tokens (@theme) — the only place colors live
│
├─ components/
│  ├─ ui/                    # Generic primitives: Button, Card, Badge, Spinner,
│  │                         #   PageHeader, FakeTag
│  ├─ layout/                # AppShell, Sidebar, ActivityFeed, nav model
│  ├─ dashboard/             # StatCard, LeadsList
│  ├─ estimate/              # VoiceCapture, EstimateCard, AdjustPricePanel,
│  │                         #   LearningMoment
│  └─ follow-up/             # MessageBubble, AiDraftCard
│
├─ lib/
│  ├─ config.ts              # ★ CENTRAL CONFIG — all knobs & copy
│  ├─ services/
│  │  ├─ types.ts            # ★ Service CONTRACTS (interfaces)
│  │  ├─ index.ts            # ★ Registry: picks mock vs real from config
│  │  ├─ mock/               # Faked implementations (the demo brain)
│  │  └─ real/               # Placeholder real implementations (to build)
│  ├─ store.tsx              # DemoProvider: cross-cutting client state
│  ├─ estimate.ts            # Pure estimate math (applyAdjustment)
│  ├─ format.ts              # Money/date/number formatting
│  ├─ leadStatus.ts          # Lead status labels + badge tones
│  ├─ debug.ts               # Gated console logger
│  └─ utils.ts               # uid, delay, now, cx
│
├─ data/seed.ts              # Demo seed world (leads, stats, sample estimate)
└─ types/index.ts            # ★ Domain types (single source of shapes)
```

`★` = the files you'll touch most when retuning or productionizing.

### Data flow (one direction)

```
config.ts ─┐
seed.ts ───┼─→ services (mock|real) ──→ page (flow state) ──→ components (UI)
types.ts ──┘                    │
                                └─→ store.tsx (durable cross-page state) ──┘
```

---

## Where to change things (quick map)

| You want to change…                     | Edit…                                            |
| --------------------------------------- | ------------------------------------------------ |
| Brand name / tagline / pitch copy       | `lib/config.ts → brand`                          |
| Turn a feature on/off                   | `lib/config.ts → features`                       |
| Swap fake AI for real AI                | `lib/config.ts → features.useRealAI` + `services/real/` |
| Estimate numbers / contingency / rounding | `lib/config.ts → estimating` (+ `lib/services/mock/estimate.ts` for base figures) |
| "Why?" reason options                   | `lib/config.ts → adjustmentReasons`              |
| Learning acknowledgement / insight copy | `lib/config.ts → copy`, `learning`               |
| Dashboard headline numbers              | `data/seed.ts → seedDashboardStats`              |
| Demo leads / sample estimate            | `data/seed.ts`                                   |
| Colors / radii / fonts (theming)        | `app/globals.css → @theme`                       |
| Add a nav route                         | `components/layout/nav.ts`                        |
| Simulated "AI thinking" speed           | `lib/config.ts → timing`                         |

---

## Conventions

- **Imports** use the `@/*` alias (→ `src/`). No deep relative `../../..`.
- **Client vs server:** pages/components that use state, effects, or the store
  start with `"use client"`. Pure presentational components stay server-capable.
- **Money** is a whole-dollar `number` (see `FAKE_VS_REAL.md` for the caveat).
- **Naming:** components `PascalCase.tsx`; libs `camelCase.ts`; one default-or-
  named export that matches the filename.
- **Every file opens with a comment** describing its single responsibility.
- **Styling** is Tailwind utilities + theme tokens only — no inline hex, no
  one-off CSS files.

## Theming

All color/radius/font decisions are CSS variables in `app/globals.css` under
`@theme`. Tailwind v4 turns them into utilities (`bg-brand`, `text-ink-muted`,
`rounded-card`). Re-skin the whole app by editing those ~10 variables.

## Debugging

- Console: set `config.features.enableDebugLog` and watch `[copilot]`-prefixed
  logs from the service layer.
- On screen: the **Activity feed** (right rail) shows every action as it happens —
  great for narrating the demo and spotting unexpected behavior.
- State: demo state is mirrored to `localStorage`
  (`contractor-copilot/demo-state/v1`); the **Reset** button (top of the Activity
  feed) clears it for a fresh run.

## Adding a feature (recipe)

1. Add/extend a **type** in `types/index.ts`.
2. If it needs intelligence, add a method to a **service interface** in
   `services/types.ts`, implement it in `services/mock/`, and stub it in
   `services/real/`.
3. Put any new tunable in **`config.ts`** (and seed data in `seed.ts`).
4. Build **components** (primitives in `ui/`, feature-specific in its folder).
5. Wire it into a **page**; record notable actions via `addActivity`.
6. Mark anything faked with `<FakeTag/>` and log it in `FAKE_VS_REAL.md`.
7. `npm run lint && npm run build` before committing.

---

## The demo script (the actual goal)

- **Minute 1 — Voice → Estimate.** Tap 🎤; an estimate appears.
- **Minute 2 — Adjust.** Change the total, pick a reason; Copilot says *"I'll
  remember that."* Watch for the reaction.
- **Minute 3 — Follow-up.** Copilot drafts a customer check-in; press Send.
- **Then ask:** "Would this save you enough time to use it every week?" and
  "What part of this would you trust the least?" — the second answer tells us
  what to build next.

## Decision log

| Date       | Decision                                                        |
| ---------- | -------------------------------------------------------------- |
| 2026-06-14 | Initial architecture: config-driven, service-seam, mock brain. |
| 2026-06-14 | Money modeled as whole-dollar numbers for the demo.            |
| 2026-06-14 | Learning engine intentionally faked (validate desire first).  |

_Add a row whenever you make a structural or principle-level decision._
