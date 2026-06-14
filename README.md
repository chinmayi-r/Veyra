# Contractor Copilot — Demo

> The office manager every small contractor wishes they had.

A clickable **vision demo** of an AI assistant for small contractors. It shows
three things in ~3 minutes: voice → estimate, an estimate that *learns how you
price*, and an assistant that drafts customer follow-ups.

This is a demo to gauge customer interest — **not all of it is real.** The
intelligence is intentionally simulated so we can validate the idea before
building the hard parts.

## Read these first

- **[`PRODUCT.md`](./PRODUCT.md)** — the product plan: problem, who it's for,
  what we're validating, roadmap, and integration plan.
- **[`design.md`](./design.md)** — architecture, principles, and where every
  setting lives. Read before changing anything.
- **[`FAKE_VS_REAL.md`](./FAKE_VS_REAL.md)** — exactly what's simulated vs. real,
  and how to swap each fake for a production backend.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run lint     # eslint
npm run build    # production build (also type-checks)
npm start        # serve the production build
```

## The three flows

1. **Dashboard** (`/`) — pipeline at a glance + the product thesis.
2. **Voice → Estimate** (`/estimate`) — record a job, get a draft estimate,
   adjust the price, and watch Copilot "learn".
3. **Follow-up Assistant** (`/follow-up`) — Copilot drafts a customer check-in
   and a reply.

## Tuning the demo

Almost everything is a one-line change in **[`src/lib/config.ts`](./src/lib/config.ts)**:
brand copy, feature flags, estimate math, reason options, learning messages, and
the simulated "AI thinking" delays. Sample data (leads, dashboard numbers) lives
in [`src/data/seed.ts`](./src/data/seed.ts). Colors/fonts are theme tokens in
[`src/app/globals.css`](./src/app/globals.css).

Built with Next.js (App Router) · TypeScript · Tailwind CSS v4.
