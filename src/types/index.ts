/**
 * Domain types for Contractor Copilot.
 *
 * This is the single source of truth for the *shape* of every piece of data
 * that moves through the app. UI, services (mock or real), and seed data all
 * import from here so a change to a type surfaces everywhere it matters.
 *
 * Money is represented as a plain number of whole US dollars. We deliberately
 * avoid cents/Decimal for the demo — see FAKE_VS_REAL.md ("Money handling").
 */

export type Money = number;

/** Where a lead sits in the contractor's pipeline. */
export type LeadStatus =
  | "new"
  | "needs_follow_up"
  | "estimate_pending"
  | "won"
  | "lost";

/** A potential or active customer. */
export interface Lead {
  id: string;
  name: string;
  project: string;
  email?: string;
  phone?: string;
  address?: string;
  status: LeadStatus;
  /** ISO timestamp. */
  createdAt: string;
}

/** Which bucket a line of an estimate belongs to. */
export type EstimateCategory = "labor" | "materials" | "contingency";

export interface EstimateLineItem {
  id: string;
  label: string;
  category: EstimateCategory;
  amount: Money;
}

/** A week range, e.g. 5–6 weeks. */
export interface Timeline {
  minWeeks: number;
  maxWeeks: number;
}

export type EstimateStatus =
  | "draft"
  | "approved"
  | "sent"
  | "accepted"
  | "rejected"
  | "ghosted";

/**
 * A single human correction to an estimate's total, plus the captured "why".
 * This is the raw material the (currently faked) learning engine consumes.
 */
export interface Adjustment {
  id: string;
  from: Money;
  to: Money;
  /** Reason codes selected by the contractor (see config.adjustmentReasons). */
  reasons: string[];
  note?: string;
  createdAt: string;
}

export interface Estimate {
  id: string;
  leadId: string;
  title: string;
  /** The raw voice transcript this estimate was generated from. */
  transcript: string;
  lineItems: EstimateLineItem[];
  total: Money;
  timeline: Timeline;
  status: EstimateStatus;
  adjustments: Adjustment[];
  createdAt: string;
}

export type MessageRole = "ai" | "customer" | "contractor";
export type MessageStatus = "draft" | "sent" | "skipped" | "scheduled";

export interface FollowUpMessage {
  id: string;
  leadId: string;
  role: MessageRole;
  body: string;
  status: MessageStatus;
  createdAt: string;
}

/**
 * The contractor's evolving price personality. In the demo this is updated by
 * counting adjustment reasons; in production it would be a real model.
 */
export interface LearningProfile {
  /** How many times each reason code has been chosen. */
  reasonCounts: Record<string, number>;
  /** Total adjustments observed — the "sample size" for insights. */
  sampleSize: number;
  /** Human-readable insight surfaced in the UI. */
  insight: string;
}

/** A line in the in-app activity / debug feed. */
export interface ActivityEvent {
  id: string;
  type:
    | "estimate_generated"
    | "estimate_adjusted"
    | "estimate_approved"
    | "estimate_sent"
    | "followup_sent"
    | "reply_received"
    | "profile_updated"
    | "info";
  message: string;
  createdAt: string;
}

export interface DashboardStats {
  leads: number;
  needsFollowUp: number;
  estimatesPending: number;
  wonJobs: number;
  revenuePipeline: Money;
}
