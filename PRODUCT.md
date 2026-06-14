# Contractor Copilot — Product Plan

> **Status: pre-product / customer validation.** This is a vision demo, not a
> shipping product. This document is the *plan and the thinking*; it is separate
> from `design.md` (how the code is built) and `FAKE_VS_REAL.md` (what's
> simulated).
>
> **Honesty rule for this file:** anything not yet verified with real customers
> or real data is labeled **[ASSUMPTION]**. Don't promote an assumption to a fact
> without evidence. No invented market sizes, metrics, or customer quotes.

---

## 1. One-liner

An AI "office manager" for small contractors that drafts estimates and customer
follow-ups — and gradually **learns how each contractor prices and communicates**.

Tagline: *The office manager every small contractor wishes they had.*

## 2. The problem (to validate)

**[ASSUMPTION]** Small contractors (1–10 person shops) lose time and jobs on the
back-office work around the actual trade:
- writing estimates is slow and done after hours,
- leads go cold because no one follows up,
- pricing is inconsistent and lives in one person's head.

We have **not** yet validated the size or ranking of these pains with real
contractors. The demo exists to do exactly that.

## 3. Target user (to validate)

**[ASSUMPTION]** Owner-operators of small residential contracting businesses
(remodels, kitchens, baths, decks, painting) who:
- quote several jobs a week,
- do their own admin (or have one overloaded office person),
- already text/email customers from a phone.

Open question: which trade/segment feels this most acutely first. **[ASSUMPTION]**

## 4. Why this could win (the wedge)

The differentiator is **not** "AI estimates" — generic tools can do that. The
wedge is **learning the individual contractor**: their margins, labor
assumptions, quality standards, and market. The thesis:

> "The more you use it, the more it works like you."

**[ASSUMPTION]** This personalization is (a) what contractors will trust and (b)
hard for large generic software to replicate, because it depends on each
contractor's own correction history.

## 5. What we are validating right now

The demo is built to test these, in priority order:

| # | Hypothesis | The demo moment that tests it | What a "yes" looks like |
|---|------------|-------------------------------|-------------------------|
| H1 | Contractors want estimates drafted for them | Flow 1: voice → estimate | "I'd use this every week" |
| H2 | **The learning idea resonates** (core bet) | Flow 1: adjust price → "I'll remember that" | They react: *"wait, it learns how I price?"* |
| H3 | Follow-up automation is valued | Flow 2: drafted check-in + reply | "This stops leads going cold" |
| H4 | Trust is the real barrier | Closing questions | They name what they'd trust least |

**Closing questions to ask every contractor (from the demo script):**
1. "Would this save you enough time to use it every week?"
2. "What part of this would you trust the least?" ← tells us what to build next.

We are **not** validating pricing, accuracy, or integrations yet.

## 6. Scope

### In scope (the demo, today)
- Three clickable flows: Dashboard, Voice → Estimate, Follow-up Assistant.
- A believable, narrated "learning" moment (simulated — see `FAKE_VS_REAL.md`).

### Explicitly out of scope (for now)
- Real AI/LLM, real speech-to-text, a real learning model.
- Sending real SMS/email; two-way messaging.
- Accounts, database, billing, multi-user.
- Pricing accuracy / real cost catalogs.

> Everything out of scope is tracked in `FAKE_VS_REAL.md` with a swap path.

## 7. Roadmap

Phases are sequenced so each one is only built **after** the prior validation.
Nothing here is committed scope until validated.

### Phase 0 — Vision demo  ✅ (this repo)
Clickable story; simulated intelligence; instrument with the Activity feed.
**Exit criteria:** qualitative signal on H1–H4 from ~5–10 contractor conversations.

### Phase 1 — Assistive MVP (real, but human-in-the-loop)  **[PLANNED]**
The cheapest *real* version that delivers value without the hard ML/compliance.
- Real LLM estimate drafting (transcript → structured line items).
- Real LLM follow-up/reply drafting.
- **Messaging handoff** instead of automated sending: Copilot drafts, the
  contractor sends from their own phone via prefilled `sms:` / `mailto:` deep
  links (no carrier compliance burden — see §8).
- Accounts + a real database to replace `seed.ts` + localStorage.
- **Defers:** the learning model (keep capturing corrections as data first).

### Phase 2 — Learning engine (the wedge becomes real)  **[PLANNED, gated on H2]**
Only build if Phase 0/1 show contractors actually want it.
- Persist every `(estimate, correction, reasons, outcome)`.
- A per-contractor preference model that measurably shifts future estimates.
- Replace the templated insight with a computed one.

### Phase 3 — Outcome learning  **[VISION]**
- Track sent estimates → Accepted / Rejected / Ghosted.
- Surface real patterns ("kitchens above $X convert worse here") and
  recommendations that help win more jobs.
- Automated two-way messaging with full compliance (see §8).

## 8. Integration plan (how it fits the contractor's real workflow)

This is the part customers will press on, so plan it honestly.

- **Messaging is the key integration.** Contractors live in texts/email.
  - **Phase 1 approach:** *assistive handoff* — draft the message, open it in the
    contractor's own SMS/email app prefilled. Real on a phone today, **zero**
    carrier compliance work. Good for early adoption and validation.
  - **Phase 3 approach:** *automated sending* via a `MessagingService`
    (Twilio/Telnyx for SMS, SendGrid/Postmark for email) with inbound webhooks
    for replies.
- **Compliance is a real gate for automated SMS (US):** A2P **10DLC**
  registration and **TCPA** consent (customer opt-in) are required before
  programmatic texting. This is unglamorous but launch-blocking — plan for it,
  and consider it a selling point ("handled for you").
- **Where it plugs in:** add a `MessagingService` interface to
  `src/lib/services/types.ts`; the UI's Send button calls it regardless of
  channel. (See the asymmetry note in `FAKE_VS_REAL.md`.)

## 9. Key risks & open questions

- **R1 — Trust in AI pricing.** Contractors' name is on the bid; will they trust
  drafted numbers? (Mitigation: always keep human-in-the-loop / editable.)
- **R2 — The wedge may not land.** If H2 fails, this is "just another estimate
  tool." (That's *why* H2 is tested before building the model.)
- **R3 — Estimate accuracy** is genuinely hard and trade/region specific.
- **R4 — Compliance friction** for automated messaging (§8).
- **Open:** pricing model, first beachhead trade/segment, and whether voice input
  is a real desire or just a demo flourish. All **[ASSUMPTION]** today.

## 10. Success signals (qualitative, for this stage)

We are pre-metrics. For Phase 0, "success" is **learning**, not numbers:
- Do contractors unprompted react to the learning moment (H2)?
- What do they say they'd trust least (H4)?
- Would they give us their next real job to try? (strongest signal)

Quantitative targets (activation, retention, conversion) are **TBD** and should
only be set once there's a real product to measure. Don't fabricate them here.

---

_Update this doc as hypotheses are validated or killed. Move items from
**[ASSUMPTION]** → fact only with evidence, and note the evidence._
