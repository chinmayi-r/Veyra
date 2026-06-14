/**
 * Formatting helpers. Centralized so currency/number/date display is consistent
 * everywhere and trivial to change (e.g. switch locale or currency) in one spot.
 */

import type { Money, Timeline } from "@/types";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** "$16,500" */
export function formatMoney(amount: Money): string {
  return currencyFormatter.format(amount);
}

/** "5–6 weeks" (or "6 weeks" when the range collapses). */
export function formatTimeline(timeline: Timeline): string {
  const { minWeeks, maxWeeks } = timeline;
  if (minWeeks === maxWeeks) return `${maxWeeks} weeks`;
  return `${minWeeks}–${maxWeeks} weeks`;
}

/** "Jun 14" — short, human date for activity feeds and cards. */
export function formatShortDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

/** "3:42 PM" */
export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

/** Round to the nearest `step` dollars (e.g. nearest $100). */
export function roundTo(amount: number, step: number): number {
  if (step <= 0) return Math.round(amount);
  return Math.round(amount / step) * step;
}
