"use client";

/**
 * Demo Flow 2 — Follow-up Assistant (route: "/follow-up").
 *
 * The estimate has been sent; three days pass. Copilot drafts a check-in, the
 * contractor sends it, the customer replies, and Copilot drafts the response.
 *
 * Drafts come from `services.followUp` (mock today). The customer's reply is a
 * scripted demo beat — see FAKE_VS_REAL.md → "Customer replies".
 */

import { useMemo, useState } from "react";
import { services } from "@/lib/services";
import { useDemo } from "@/lib/store";
import { now, uid, delay } from "@/lib/utils";
import { config } from "@/lib/config";
import {
  PRIMARY_LEAD_ID,
  seedFollowUpHistory,
  seedPrimaryEstimate,
} from "@/data/seed";
import type { FollowUpMessage, MessageRole } from "@/types";

import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Spinner } from "@/components/ui/Spinner";
import { MessageBubble } from "@/components/follow-up/MessageBubble";
import { AiDraftCard } from "@/components/follow-up/AiDraftCard";

/** Scripted customer reply that drives the second half of the flow. FAKE. */
const CUSTOMER_REPLY = "Could we do laminate instead?";

type Stage =
  | "idle"
  | "draftingInitial"
  | "reviewInitial"
  | "awaitingReply"
  | "draftingReply"
  | "reviewReply"
  | "done"
  | "skipped"
  | "scheduled";

export default function FollowUpPage() {
  const { leads, addActivity } = useDemo();
  const lead = useMemo(
    () => leads.find((l) => l.id === PRIMARY_LEAD_ID),
    [leads],
  );

  const [messages, setMessages] = useState<FollowUpMessage[]>(
    seedFollowUpHistory,
  );
  const [stage, setStage] = useState<Stage>("idle");
  const [initialDraft, setInitialDraft] = useState("");
  const [replyDraft, setReplyDraft] = useState("");
  const [busy, setBusy] = useState(false);

  if (!lead) return null;

  function appendMessage(role: MessageRole, body: string) {
    setMessages((cur) => [
      ...cur,
      {
        id: uid("msg"),
        leadId: PRIMARY_LEAD_ID,
        role,
        body,
        status: "sent",
        createdAt: now(),
      },
    ]);
  }

  async function handleDraftInitial() {
    setStage("draftingInitial");
    const draft = await services.followUp.draftInitial(
      lead!,
      seedPrimaryEstimate,
    );
    setInitialDraft(draft);
    setStage("reviewInitial");
  }

  async function handleSendInitial(text: string) {
    setBusy(true);
    appendMessage("contractor", text);
    addActivity({
      type: "followup_sent",
      message: `Sent follow-up to ${lead!.name}`,
    });
    setBusy(false);
    setStage("awaitingReply");

    // Scripted: the customer replies a moment later.
    await delay(config.timing.replyDraftMs);
    appendMessage("customer", CUSTOMER_REPLY);
    addActivity({
      type: "reply_received",
      message: `${lead!.name} replied`,
    });

    setStage("draftingReply");
    const draft = await services.followUp.draftReply(lead!, CUSTOMER_REPLY);
    setReplyDraft(draft);
    setStage("reviewReply");
  }

  function handleSendReply(text: string) {
    appendMessage("contractor", text);
    addActivity({
      type: "followup_sent",
      message: `Replied to ${lead!.name}`,
    });
    setStage("done");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Follow-up Assistant"
        subtitle="Copilot keeps every lead warm so none slip through the cracks."
      />

      {/* Context */}
      <Card
        title={lead.name}
        subtitle={`${lead.project} · estimate sent`}
        action={<Badge tone="brand">3 days ago</Badge>}
      >
        <div className="space-y-3">
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}

          {stage === "awaitingReply" && (
            <div className="flex justify-start">
              <Spinner label="Customer is typing…" />
            </div>
          )}
        </div>
      </Card>

      {/* Stage-driven controls */}
      {stage === "idle" && (
        <div className="flex items-center justify-between gap-3 rounded-card border border-line bg-surface px-5 py-4">
          <p className="text-sm text-ink-muted">
            No reply yet. Want Copilot to nudge {lead.name.split(" ")[0]}?
          </p>
          <Button variant="primary" icon="✍️" onClick={handleDraftInitial}>
            Draft follow-up
          </Button>
        </div>
      )}

      {stage === "draftingInitial" && (
        <Card>
          <Spinner label="Drafting a friendly check-in…" />
        </Card>
      )}

      {stage === "reviewInitial" && (
        <AiDraftCard
          draft={initialDraft}
          busy={busy}
          showSkip
          showSchedule
          onSend={handleSendInitial}
          onSkip={() => setStage("skipped")}
          onSchedule={() => setStage("scheduled")}
        />
      )}

      {stage === "draftingReply" && (
        <Card>
          <Spinner label="Drafting a reply…" />
        </Card>
      )}

      {stage === "reviewReply" && (
        <AiDraftCard draft={replyDraft} onSend={handleSendReply} />
      )}

      {stage === "done" && (
        <Card>
          <p className="text-sm text-ink">
            ✅ Conversation handled. Copilot will keep watching for the next reply.
          </p>
        </Card>
      )}

      {stage === "skipped" && (
        <Card>
          <p className="text-sm text-ink-muted">
            Skipped. Copilot won&apos;t nudge this lead today.
          </p>
        </Card>
      )}

      {stage === "scheduled" && (
        <Card>
          <p className="text-sm text-ink-muted">
            🕑 Scheduled. Copilot will send this follow-up later.
          </p>
        </Card>
      )}
    </div>
  );
}
