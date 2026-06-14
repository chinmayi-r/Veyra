/**
 * SEED DATA — the demo's starting world.
 *
 * Everything here is illustrative sample data so the dashboard and flows look
 * "lived in" from the first screen. Edit freely to tailor a pitch. The dashboard
 * headline numbers are intentionally fixed talking points (they match the
 * vision deck) rather than computed from the lists — see FAKE_VS_REAL.md.
 */

import type {
  DashboardStats,
  Estimate,
  FollowUpMessage,
  Lead,
} from "@/types";

/** The contractor's pipeline. Sarah is the star of Demo Flow 2. */
export const seedLeads: Lead[] = [
  {
    id: "lead_sarah",
    name: "Sarah Chen",
    project: "Kitchen Remodel",
    email: "sarah.chen@example.com",
    phone: "(555) 014-2231",
    address: "418 Maple Ave",
    status: "estimate_pending",
    createdAt: "2026-06-08T15:00:00.000Z",
  },
  {
    id: "lead_marcus",
    name: "Marcus Boyd",
    project: "Bathroom Renovation",
    email: "mboyd@example.com",
    status: "needs_follow_up",
    createdAt: "2026-06-05T17:30:00.000Z",
  },
  {
    id: "lead_delgado",
    name: "Rosa Delgado",
    project: "Deck Construction",
    phone: "(555) 771-9082",
    status: "needs_follow_up",
    createdAt: "2026-06-04T14:10:00.000Z",
  },
  {
    id: "lead_tran",
    name: "Kevin Tran",
    project: "Basement Finishing",
    status: "new",
    createdAt: "2026-06-12T19:45:00.000Z",
  },
  {
    id: "lead_okafor",
    name: "Ada Okafor",
    project: "Whole-Home Repaint",
    email: "ada.okafor@example.com",
    status: "won",
    createdAt: "2026-05-22T16:00:00.000Z",
  },
];

/** The lead used to drive the interactive flows. */
export const PRIMARY_LEAD_ID = "lead_sarah";

/**
 * Dashboard headline stats. FAKE / fixed: these are the pitch's hero numbers,
 * not a live rollup of `seedLeads`. A real app would derive these.
 */
export const seedDashboardStats: DashboardStats = {
  leads: 12,
  needsFollowUp: 4,
  estimatesPending: 3,
  wonJobs: 5,
  revenuePipeline: 73500,
};

/**
 * The estimate already sent to the primary lead — context for Demo Flow 2 so the
 * follow-up flow stands on its own without first running Flow 1.
 */
export const seedPrimaryEstimate: Estimate = {
  id: "est_seed_sarah",
  leadId: PRIMARY_LEAD_ID,
  title: "Kitchen Remodel",
  transcript:
    "Kitchen remodel. Replace cabinets, quartz countertops, backsplash, " +
    "repaint walls. Customer wants it done within six weeks.",
  lineItems: [
    { id: "li_s1", label: "Labor", category: "labor", amount: 8500 },
    { id: "li_s2", label: "Materials", category: "materials", amount: 7200 },
    { id: "li_s3", label: "Contingency", category: "contingency", amount: 800 },
  ],
  total: 16500,
  timeline: { minWeeks: 5, maxWeeks: 6 },
  status: "sent",
  adjustments: [],
  createdAt: "2026-06-08T15:00:00.000Z",
};

/** A short conversation history shown in the follow-up flow before AI drafts. */
export const seedFollowUpHistory: FollowUpMessage[] = [
  {
    id: "msg_seed_1",
    leadId: PRIMARY_LEAD_ID,
    role: "contractor",
    body: "Sent over the kitchen remodel proposal — total came to $16,500.",
    status: "sent",
    createdAt: "2026-06-08T15:05:00.000Z",
  },
];
