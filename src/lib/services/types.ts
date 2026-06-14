/**
 * ────────────────────────────────────────────────────────────────────────────
 *  SERVICE CONTRACTS — the seam between the UI and "the intelligence".
 * ────────────────────────────────────────────────────────────────────────────
 *
 *  Every AI-ish capability the demo shows is defined here as an interface. The
 *  UI only ever talks to these interfaces, never to a concrete implementation.
 *
 *  Today the only implementation is the MOCK one (./mock/*), which fabricates
 *  plausible results. To go to production you write a REAL implementation of the
 *  same interfaces (e.g. backed by the Claude API) and flip
 *  config.features.useRealAI — no UI changes required.
 *
 *  This is the file to read first when wiring up real services.
 */

import type {
  Estimate,
  Lead,
  LearningProfile,
} from "@/types";

/** Turns a contractor's spoken job description into text. */
export interface VoiceService {
  /**
   * FAKE today: returns a canned transcript. Real: would accept recorded audio
   * (Blob) and call a speech-to-text API.
   */
  transcribe(audio?: Blob): Promise<string>;
}

export interface EstimateDraftInput {
  leadId: string;
  transcript: string;
}

/** Produces and explains draft estimates from a transcript. */
export interface EstimateService {
  /** Generate a fresh draft estimate from a job transcript. */
  generate(input: EstimateDraftInput): Promise<Estimate>;
  /**
   * Regenerate — same input, a (slightly) different take. Lets the contractor
   * hit "Regenerate" and see variation.
   */
  regenerate(previous: Estimate): Promise<Estimate>;
  /** "Ask AI Why" — a plain-language rationale for the numbers. */
  explain(estimate: Estimate): Promise<string>;
}

export interface LearningResult {
  /** Customer-facing acknowledgement to show in the UI. */
  message: string;
  /** The updated learning profile. */
  profile: LearningProfile;
}

/**
 * Captures human corrections and (eventually) personalizes future estimates.
 * THIS IS THE PRODUCT'S "SECRET SAUCE" — and the part most heavily faked today.
 */
export interface LearningService {
  /** Fold a single correction into the profile and return an acknowledgement. */
  recordAdjustment(
    profile: LearningProfile,
    from: number,
    to: number,
    reasons: string[],
  ): Promise<LearningResult>;
}

/** Drafts customer-facing follow-up and reply messages. */
export interface FollowUpService {
  /** First nudge after an estimate is sent. */
  draftInitial(lead: Lead, estimate: Estimate): Promise<string>;
  /** A suggested reply to something the customer said. */
  draftReply(lead: Lead, customerMessage: string): Promise<string>;
}

/** The full set of capabilities the app depends on. */
export interface Services {
  voice: VoiceService;
  estimate: EstimateService;
  learning: LearningService;
  followUp: FollowUpService;
}
