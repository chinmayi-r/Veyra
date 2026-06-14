/** Display metadata for lead statuses — labels and badge tones in one place. */

import type { LeadStatus } from "@/types";

type Tone = "neutral" | "brand" | "success" | "warning" | "danger";

export const LEAD_STATUS: Record<LeadStatus, { label: string; tone: Tone }> = {
  new: { label: "New", tone: "brand" },
  needs_follow_up: { label: "Needs Follow-Up", tone: "warning" },
  estimate_pending: { label: "Estimate Pending", tone: "neutral" },
  won: { label: "Won", tone: "success" },
  lost: { label: "Lost", tone: "danger" },
};
