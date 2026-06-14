/**
 * MOCK FollowUpService — FAKE.
 * Returns templated messages personalized only with the customer's first name
 * and project. A real version would call an LLM with full conversation context.
 * See FAKE_VS_REAL.md → "Follow-up & reply drafting".
 */

import { config } from "@/lib/config";
import { debug } from "@/lib/debug";
import { delay } from "@/lib/utils";
import type { Estimate, Lead } from "@/types";
import type { FollowUpService } from "@/lib/services/types";

function firstName(name: string): string {
  return name.split(" ")[0] || name;
}

export const mockFollowUpService: FollowUpService = {
  async draftInitial(lead, estimate: Estimate) {
    debug.trace("FollowUpService.draftInitial (mock)", { leadId: lead.id });
    await delay(config.timing.followUpDraftMs);
    return (
      `Hi ${firstName(lead.name)}! Just checking in regarding the ` +
      `${estimate.title.toLowerCase()} proposal I sent over. Let me know if ` +
      `you'd like to discuss options or have any questions.`
    );
  },

  async draftReply(lead: Lead, customerMessage: string) {
    debug.trace("FollowUpService.draftReply (mock)", {
      leadId: lead.id,
      customerMessage,
    });
    await delay(config.timing.replyDraftMs);

    // FAKE: a tiny bit of keyword routing so the canned reply feels relevant.
    const msg = customerMessage.toLowerCase();
    if (msg.includes("laminate")) {
      return (
        "Absolutely. I can revise the proposal using laminate countertops " +
        "and resend an updated estimate."
      );
    }
    if (msg.includes("price") || msg.includes("cheaper") || msg.includes("budget")) {
      return (
        "Happy to find ways to fit your budget — I can adjust materials or " +
        "phase the work and send a revised estimate."
      );
    }
    return (
      "Great question — let me put together a quick revised estimate that " +
      "reflects that and send it right over."
    );
  },
};
