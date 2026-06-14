/**
 * REAL services — NOT IMPLEMENTED YET (placeholder).
 *
 * This is where production implementations of the contracts in ../types.ts go,
 * e.g. backed by the Claude API for estimate/follow-up drafting and a real
 * preference model for learning. Each method below documents what it must do.
 *
 * When you implement these, flip `config.features.useRealAI` to true — the
 * registry in ../index.ts will pick them up and the UI won't change.
 */

import type { Services } from "@/lib/services/types";

const notImplemented = (name: string) => async (): Promise<never> => {
  throw new Error(
    `[copilot] Real service "${name}" is not implemented yet. ` +
      `Implement it in src/lib/services/real/ and keep config.features.useRealAI=false until then.`,
  );
};

export const realServices: Services = {
  voice: {
    // Send recorded audio to a speech-to-text API and return the transcript.
    transcribe: notImplemented("voice.transcribe"),
  },
  estimate: {
    // Prompt an LLM (e.g. Claude) with the transcript + the contractor's
    // learning profile to produce structured line items.
    generate: notImplemented("estimate.generate"),
    regenerate: notImplemented("estimate.regenerate"),
    explain: notImplemented("estimate.explain"),
  },
  learning: {
    // Persist the correction and update a real preference model / profile store.
    recordAdjustment: notImplemented("learning.recordAdjustment"),
  },
  followUp: {
    // Draft messages with an LLM given full conversation + estimate context.
    draftInitial: notImplemented("followUp.draftInitial"),
    draftReply: notImplemented("followUp.draftReply"),
  },
};
