# FAKE vs. REAL — what's simulated, what's not, and how to make it real

> **Purpose:** an honest, meticulous map of the demo so we never confuse
> ourselves (or a customer) about what works. Every simulated thing in the UI is
> marked with a ⚙︎ **Simulated** tag; this file is the master list behind those
> tags.
>
> **Golden rule:** the UI talks only to service interfaces
> (`src/lib/services/types.ts`). To make any capability real, implement it in
> `src/lib/services/real/` and flip `config.features.useRealAI = true`. **No UI
> changes required.**

Legend: 🟥 Fake · 🟧 Partly real · 🟩 Real

---

## Summary table

| Capability                  | Status | Where it lives                                  | What "real" needs                                   |
| --------------------------- | ------ | ----------------------------------------------- | --------------------------------------------------- |
| Voice capture / transcription | 🟥    | `services/mock/voice.ts`                        | Mic recording + speech-to-text API                  |
| Estimate generation         | 🟥     | `services/mock/estimate.ts`                     | LLM + a real pricing model / catalog                |
| "Ask AI Why" explanation    | 🟥     | `services/mock/estimate.ts → explain`           | LLM with the estimate as context                    |
| Price adjustment math       | 🟩     | `lib/estimate.ts`                               | (already real arithmetic)                           |
| Reason capture ("Why?")     | 🟧     | `AdjustPricePanel` + `config.adjustmentReasons` | Real: persist signals to a store/model              |
| **Learning engine**         | 🟥     | `services/mock/learning.ts`                     | A real preference model trained on corrections      |
| Personalized insight ("12% above avg") | 🟥 | `config.copy.insightTemplate`              | Computed from the contractor's history              |
| Follow-up drafting          | 🟥     | `services/mock/followUp.ts`                     | LLM with full conversation context                  |
| Reply drafting              | 🟥     | `services/mock/followUp.ts → draftReply`        | LLM; real inbound message handling                  |
| Customer reply in flow 2    | 🟥     | `app/follow-up/page.tsx` (`CUSTOMER_REPLY`)     | Real two-way messaging (SMS/email) + webhooks       |
| Dashboard headline stats    | 🟥     | `data/seed.ts → seedDashboardStats`             | Derive from real pipeline data                      |
| Leads / pipeline            | 🟥     | `data/seed.ts → seedLeads`                      | Real CRM / DB + auth                                |
| Phase-2 outcome insights    | 🟥     | `config.outcomeInsights`                        | Analytics over real accept/reject/ghost outcomes    |
| Persistence                 | 🟧     | `lib/store.tsx` (localStorage)                  | Real DB + accounts; localStorage is per-browser only |

---

## Details & how to swap each one

### 🟥 Voice capture / transcription
- **Now:** the 🎤 button ignores audio and returns one hardcoded transcript after
  a fake delay (`config.timing.voiceTranscribeMs`).
- **Real:** record audio in the browser (`MediaRecorder`), POST it to a
  speech-to-text service, return the transcript. Implement
  `realServices.voice.transcribe(audio)`.

### 🟥 Estimate generation & "Ask AI Why"
- **Now:** base labor/materials figures are hardcoded in
  `services/mock/estimate.ts`; only the timeline is lightly parsed from the
  transcript. Contingency/rounding use real config-driven math. The explanation
  is an assembled template.
- **Too basic for production:** there is no real pricing intelligence — no
  materials catalog, labor rates, square footage, or regional pricing.
- **Real:** prompt an LLM (e.g. Claude) with the transcript **plus the
  contractor's learning profile** to produce structured line items, and have it
  generate the rationale for "Ask AI Why".

### 🟩 / 🟧 Adjustment + reason capture
- **Real part:** `lib/estimate.ts → applyAdjustment` does honest arithmetic
  (rescales line items, recomputes contingency, records the correction).
- **Faked part:** the captured reasons are only **counted** (in
  `services/mock/learning.ts`); they don't train anything.

### 🟥 Learning engine — THE SECRET SAUCE (most important fake)
- **Now:** `recordAdjustment` increments per-reason counters and returns the
  **hardcoded** acknowledgement `config.copy.learningAcknowledged`. The
  "Based on your past N corrections… 12% above local averages" insight is a
  template filled with `config.learning.fakeMarginPct` — **not computed**.
- **Why faked on purpose:** per the product thesis, we validate *desire* for
  this before building the model. Watch whether contractors say *"wait, it learns
  how I price?"*
- **Real:** persist each `(estimate, correction, reasons, outcome)` and train /
  fit a per-contractor preference model that actually shifts future estimates.
  `config.learning.insightThreshold` is set to `1` so the moment triggers
  immediately in a demo — raise it for realism.

### 🟥 Follow-up & reply drafting + sending
- **Now (drafting):** templated strings personalized with the customer's first
  name; the reply does tiny keyword routing (e.g. "laminate"). See
  `services/mock/followUp.ts`.
- **Now (sending):** "Send" only appends a bubble to the on-screen conversation
  (`app/follow-up/page.tsx`). Nothing leaves the app — no SMS/email is sent.
  Note: *drafting* is behind the service seam, but *sending* is **not abstracted
  yet** — there is no `MessagingService`. Adding one is the first real-integration
  step.
- **Real:** LLM drafting with full thread context; a `MessagingService` for real
  outbound SMS/email (e.g. Twilio/SendGrid) and inbound handling via webhooks.
  Carrier compliance (A2P 10DLC, TCPA consent) gates real SMS — see PRODUCT.md.

### 🟥 Customer reply in Demo Flow 2
- **Now:** after the contractor sends, the page injects a scripted reply
  (`CUSTOMER_REPLY = "Could we do laminate instead?"`) to advance the demo.
- **Real:** genuine two-way messaging with the customer.

### 🟥 Dashboard stats, leads, Phase-2 insights
- **Now:** fixed sample numbers/lists in `data/seed.ts` and `config.outcomeInsights`
  (illustrative values chosen to tell the vision story). The dashboard stats are
  **not** a rollup of the leads list.
- **Real:** compute from a real datastore of leads, estimates, and outcomes
  behind authentication.

### 🟧 Persistence
- **Now:** demo state is saved to `localStorage` so a single browser survives
  refreshes; **Reset** clears it. Nothing is shared across devices/users.
- **Real:** a database + user accounts.

---

## Money handling (known simplification)
Money is a plain whole-dollar `number` (`type Money = number`). Fine for a demo,
**not** for production — real billing needs integer cents or a decimal type to
avoid floating-point rounding errors. Centralized in `types/index.ts` and
`lib/format.ts` so it's a contained change later.

## Production gaps checklist (beyond the fakes above)
- [ ] Authentication & multi-tenant accounts
- [ ] Persistent database (replace seed.ts + localStorage)
- [ ] Real LLM integration for estimate/follow-up/explanations
- [ ] Speech-to-text for voice
- [ ] Real messaging (SMS/email) with inbound webhooks
- [ ] Actual learning/preference model + outcome analytics
- [ ] Money as integer cents/decimal
- [ ] Error/empty/loading states for failed service calls (currently happy-path)
- [ ] Tests (pure helpers in `lib/` are the easiest place to start)
- [ ] Observability/analytics on real usage

> Keep this file honest. If you add a feature, add its row. If you make something
> real, move it down the table and update the status emoji.
