/**
 * MOCK EstimateService — FAKE.
 *
 * Produces a plausible kitchen-remodel estimate. It does a *little* light
 * keyword parsing of the transcript so the demo feels responsive, but the
 * numbers are fabricated, not derived from real pricing data.
 * See FAKE_VS_REAL.md → "Estimate generation".
 */

import { config } from "@/lib/config";
import { debug } from "@/lib/debug";
import { delay, now, uid } from "@/lib/utils";
import { roundTo } from "@/lib/format";
import type {
  Estimate,
  EstimateLineItem,
  Timeline,
} from "@/types";
import type {
  EstimateDraftInput,
  EstimateService,
} from "@/lib/services/types";

/** Sum line items and append a contingency line based on config.contingencyRate. */
function withContingency(
  base: Omit<EstimateLineItem, "id">[],
): EstimateLineItem[] {
  const items = base.map((item) => ({ ...item, id: uid("li") }));
  const subtotal = items.reduce((sum, i) => sum + i.amount, 0);
  const contingency = roundTo(
    subtotal * config.estimating.contingencyRate,
    config.estimating.roundToNearest,
  );
  items.push({
    id: uid("li"),
    label: "Contingency",
    category: "contingency",
    amount: contingency,
  });
  return items;
}

/** Pull a rough timeline out of the transcript ("six weeks" → 5–6 weeks). */
function inferTimeline(transcript: string): Timeline {
  const t = transcript.toLowerCase();
  const match = t.match(/(\d+)\s*week/);
  if (match) {
    const weeks = parseInt(match[1], 10);
    return { minWeeks: Math.max(1, weeks - 1), maxWeeks: weeks };
  }
  return config.estimating.defaultTimeline;
}

/** Build the canonical demo estimate, optionally nudged by a seed for variety. */
function buildEstimate(
  input: EstimateDraftInput,
  seed = 0,
): Estimate {
  // FAKE base figures. A real estimator would compute these from a catalog,
  // labor rates, square footage, etc.
  const laborBase = 8500 + seed * 400;
  const materialsBase = 7200 + seed * 300;

  const lineItems = withContingency([
    { label: "Labor", category: "labor", amount: laborBase },
    { label: "Materials", category: "materials", amount: materialsBase },
  ]);
  const total = roundTo(
    lineItems.reduce((sum, i) => sum + i.amount, 0),
    config.estimating.roundToNearest,
  );

  return {
    id: uid("est"),
    leadId: input.leadId,
    title: "Kitchen Remodel",
    transcript: input.transcript,
    lineItems,
    total,
    timeline: inferTimeline(input.transcript),
    status: "draft",
    adjustments: [],
    createdAt: now(),
  };
}

export const mockEstimateService: EstimateService = {
  async generate(input) {
    debug.trace("EstimateService.generate (mock)", input);
    await delay(config.timing.estimateGenerateMs);
    return buildEstimate(input, 0);
  },

  async regenerate(previous) {
    debug.trace("EstimateService.regenerate (mock)", { id: previous.id });
    await delay(config.timing.estimateGenerateMs);
    // Vary the numbers a touch so "Regenerate" visibly does something.
    const seed = 1 + Math.floor(Math.random() * 2);
    return buildEstimate(
      { leadId: previous.leadId, transcript: previous.transcript },
      seed,
    );
  },

  async explain(estimate) {
    debug.trace("EstimateService.explain (mock)", { id: estimate.id });
    await delay(config.timing.explainMs);
    const labor = estimate.lineItems.find((i) => i.category === "labor");
    const materials = estimate.lineItems.find(
      (i) => i.category === "materials",
    );
    // FAKE narration assembled from the line items.
    return [
      `Here's how I got to this number:`,
      `• Labor (${money(labor?.amount)}): cabinet removal/install, countertop`,
      `  fitting, backsplash, and painting for a standard kitchen footprint.`,
      `• Materials (${money(materials?.amount)}): quartz, cabinetry, tile, and`,
      `  paint at mid-range supplier pricing.`,
      `• I added a ${(config.estimating.contingencyRate * 100).toFixed(0)}% ` +
        `contingency buffer for surprises behind the walls.`,
      `The ${estimate.timeline.minWeeks}–${estimate.timeline.maxWeeks} week`,
      `window reflects the rush timeline the customer asked for.`,
    ].join("\n");
  },
};

function money(n?: number): string {
  return n == null ? "—" : `$${n.toLocaleString("en-US")}`;
}
