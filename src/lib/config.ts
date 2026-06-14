/**
 * ────────────────────────────────────────────────────────────────────────────
 *  CENTRAL CONFIG — the one file you edit to change the demo's behavior & copy.
 * ────────────────────────────────────────────────────────────────────────────
 *
 *  Design rule (see design.md → "Single source of tunables"):
 *  If a value is a "knob" — a number you might tweak, a feature you might turn
 *  on/off, or a piece of customer-facing copy — it lives HERE, not inline in a
 *  component. This keeps the codebase easy to retune for a pitch and easy to
 *  hand to a real backend later.
 *
 *  Anything labelled FAKE here is documented in FAKE_VS_REAL.md.
 */

export const config = {
  /** Brand / positioning copy shown across the app. */
  brand: {
    name: "Contractor Copilot",
    shortName: "Copilot",
    tagline: "The office manager every small contractor wishes they had.",
    /** One-liner shown in the demo banner. */
    pitch: "The more you use it, the more it works like you.",
  },

  /**
   * FEATURE FLAGS — flip these to change what the app actually does.
   * `useRealAI` is the single switch that swaps mock services for real ones
   * (wired in src/lib/services/index.ts). It is false for the demo.
   */
  features: {
    useRealAI: false, // FAKE: true would call a real LLM (not implemented yet)
    showDemoBanner: true, // shows the "Demo — some data is simulated" ribbon
    persistToLocalStorage: true, // keep demo state across page reloads
    enableDebugLog: true, // console.* logging via lib/debug.ts
    showActivityFeed: true, // on-screen event/debug feed
  },

  /**
   * Simulated network latency (ms) so faked AI calls *feel* real in a demo.
   * Set to 0 to make everything instant.
   */
  timing: {
    voiceTranscribeMs: 1400,
    estimateGenerateMs: 1600,
    explainMs: 900,
    followUpDraftMs: 1100,
    replyDraftMs: 1100,
    learningUpdateMs: 700,
  },

  /**
   * Estimate math knobs. The mock estimator uses these; a real estimator can
   * read the same values so the UI never has to change.
   */
  estimating: {
    /** Contingency as a fraction of (labor + materials). */
    contingencyRate: 0.05,
    /** Default timeline when the transcript doesn't imply one. */
    defaultTimeline: { minWeeks: 4, maxWeeks: 6 },
    /** Rounding granularity for displayed totals, in dollars. */
    roundToNearest: 100,
  },

  /**
   * Reason codes for the "Why did you change the price?" prompts. These drive
   * both the UI buttons AND the (faked) learning counters, so add/rename in one
   * place. `id` is stored; `label` is shown.
   */
  adjustmentReasons: {
    increase: [
      { id: "materials_underestimated", label: "Materials underestimated" },
      { id: "difficult_customer", label: "Customer is difficult" },
      { id: "high_end_neighborhood", label: "High-end neighborhood" },
      { id: "rush_timeline", label: "Rush timeline" },
      { id: "other", label: "Other" },
    ],
    decrease: [
      { id: "losing_bids", label: "Losing bids" },
      { id: "materials_overpriced", label: "Materials overpriced" },
      { id: "labor_excessive", label: "Labor estimate excessive" },
      { id: "competitor_pressure", label: "Competitor pressure" },
      { id: "other", label: "Other" },
    ],
  },

  /**
   * Customer-facing copy for the (faked) learning moments. Keeping these here
   * makes it trivial to A/B different "it learns you" messaging in a pitch.
   */
  copy: {
    learningAcknowledged:
      "Got it. I'll use this feedback when drafting future estimates.",
    profileUpdated: "We've updated future estimates based on your preferences.",
    /** Shown once enough adjustments exist (sampleSize >= insightThreshold). */
    insightTemplate:
      "Based on your past {sampleSize} corrections, you typically price about {pct}% above local averages.",
  },

  /** How many adjustments before we surface a "learned" insight. */
  learning: {
    insightThreshold: 1, // low for demo so it triggers immediately; FAKE
    /** The fake "% above local average" number we boast about. */
    fakeMarginPct: 12,
  },

  /**
   * Phase-2 "outcome learning" insights. Pure narrative for the pitch — these
   * are hardcoded talking points, NOT computed. See FAKE_VS_REAL.md.
   */
  outcomeInsights: [
    "Kitchen remodels above $22,000 have a lower acceptance rate in your area.",
    "Adding detailed material breakdowns improves acceptance by 14%.",
  ],
} as const;

export type Config = typeof config;
