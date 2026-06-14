/**
 * MOCK LearningService — THE MOST IMPORTANT FAKE IN THE DEMO.
 *
 * The whole pitch is "the more you use it, the more it works like you." In
 * production this would be a real preference model trained on the contractor's
 * corrections and job outcomes. Today it just:
 *   1. counts which reason codes get picked, and
 *   2. echoes a hardcoded "I've learned" acknowledgement.
 *
 * The point of the demo is to watch whether contractors light up at this moment.
 * See FAKE_VS_REAL.md → "Learning engine (secret sauce)".
 */

import { config } from "@/lib/config";
import { debug } from "@/lib/debug";
import { delay } from "@/lib/utils";
import type { LearningProfile } from "@/types";
import type {
  LearningResult,
  LearningService,
} from "@/lib/services/types";

/** Fresh, empty profile — used to seed the store. */
export function emptyProfile(): LearningProfile {
  return { reasonCounts: {}, sampleSize: 0, insight: "" };
}

function buildInsight(sampleSize: number): string {
  if (sampleSize < config.learning.insightThreshold) return "";
  return config.copy.insightTemplate
    .replace("{sampleSize}", String(sampleSize))
    .replace("{pct}", String(config.learning.fakeMarginPct));
}

export const mockLearningService: LearningService = {
  async recordAdjustment(profile, from, to, reasons): Promise<LearningResult> {
    debug.trace("LearningService.recordAdjustment (mock)", {
      from,
      to,
      reasons,
    });
    await delay(config.timing.learningUpdateMs);

    // Fold reason codes into running counts (this part is "real" bookkeeping;
    // it just doesn't feed any actual model).
    const reasonCounts = { ...profile.reasonCounts };
    for (const r of reasons) reasonCounts[r] = (reasonCounts[r] ?? 0) + 1;

    const sampleSize = profile.sampleSize + 1;
    const updated: LearningProfile = {
      reasonCounts,
      sampleSize,
      insight: buildInsight(sampleSize),
    };

    return {
      // FAKE acknowledgement copy lives in config.copy.
      message: config.copy.learningAcknowledged,
      profile: updated,
    };
  },
};
