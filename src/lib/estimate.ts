/**
 * Pure estimate transforms. Kept separate from React/services so the math is
 * easy to read, reuse, and unit-test.
 */

import { config } from "@/lib/config";
import { now, uid } from "@/lib/utils";
import { roundTo } from "@/lib/format";
import type { Adjustment, Estimate } from "@/types";

/**
 * Apply a contractor's price correction to an estimate.
 *
 * The contractor's chosen `newTotal` is authoritative. We rescale the
 * labor/materials lines proportionally to absorb the change (keeping the
 * breakdown believable) and record the correction + reasons for the learning
 * loop. Contingency is recomputed from config so the rate stays consistent.
 */
export function applyAdjustment(
  estimate: Estimate,
  newTotal: number,
  reasons: string[],
  note?: string,
): Estimate {
  const fixed = estimate.lineItems.filter((i) => i.category === "contingency");
  const variable = estimate.lineItems.filter(
    (i) => i.category !== "contingency",
  );
  const variableSum = variable.reduce((s, i) => s + i.amount, 0) || 1;

  // Target for the variable lines so that variable + contingency ≈ newTotal,
  // with contingency derived from the variable subtotal at the configured rate.
  const targetVariable = newTotal / (1 + config.estimating.contingencyRate);
  const factor = targetVariable / variableSum;

  const rescaledVariable = variable.map((i) => ({
    ...i,
    amount: roundTo(i.amount * factor, config.estimating.roundToNearest),
  }));
  const newVariableSum = rescaledVariable.reduce((s, i) => s + i.amount, 0);
  const contingency = roundTo(
    newVariableSum * config.estimating.contingencyRate,
    config.estimating.roundToNearest,
  );

  const lineItems = [
    ...rescaledVariable,
    ...fixed.map((i) => ({ ...i, amount: contingency })),
  ];

  const adjustment: Adjustment = {
    id: uid("adj"),
    from: estimate.total,
    to: newTotal,
    reasons,
    note,
    createdAt: now(),
  };

  return {
    ...estimate,
    lineItems,
    total: newTotal, // contractor's number is the source of truth
    adjustments: [...estimate.adjustments, adjustment],
  };
}
