"use client";

/**
 * Demo Flow 1 — Voice → Estimate (route: "/estimate").
 *
 * Orchestrates the whole first act of the demo:
 *   record (faked) → generate estimate → Approve / Adjust / Ask Why / Regenerate
 *   → (on adjust) capture the reason → show the learning moment.
 *
 * All "intelligence" comes from `services` (mock today). Durable facts (the
 * learning profile, the activity feed) live in the demo store; transient flow
 * state lives here.
 */

import { useState } from "react";
import Link from "next/link";
import { services } from "@/lib/services";
import { useDemo } from "@/lib/store";
import { applyAdjustment } from "@/lib/estimate";
import { config } from "@/lib/config";
import { formatMoney } from "@/lib/format";
import { debug } from "@/lib/debug";
import { PRIMARY_LEAD_ID } from "@/data/seed";
import type { Estimate } from "@/types";

import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { VoiceCapture } from "@/components/estimate/VoiceCapture";
import { EstimateCard } from "@/components/estimate/EstimateCard";
import { AdjustPricePanel } from "@/components/estimate/AdjustPricePanel";
import { LearningMoment } from "@/components/estimate/LearningMoment";

export default function EstimatePage() {
  const { learningProfile, setProfile, addActivity } = useDemo();

  // Transient flow state.
  const [transcript, setTranscript] = useState("");
  const [listening, setListening] = useState(false);
  const [estimate, setEstimate] = useState<Estimate | null>(null);
  const [generating, setGenerating] = useState(false);

  const [explanation, setExplanation] = useState<string | null>(null);
  const [explaining, setExplaining] = useState(false);

  const [adjusting, setAdjusting] = useState(false);
  const [savingAdjust, setSavingAdjust] = useState(false);
  const [learningMessage, setLearningMessage] = useState<string | null>(null);

  /** 🎤 → transcript → auto-generate the first estimate. */
  async function handleCapture() {
    setListening(true);
    resetDerived();
    const text = await services.voice.transcribe();
    setTranscript(text);
    setListening(false);
    await generate(text);
  }

  async function generate(text: string) {
    setGenerating(true);
    const est = await services.estimate.generate({
      leadId: PRIMARY_LEAD_ID,
      transcript: text,
    });
    setEstimate(est);
    setGenerating(false);
    addActivity({
      type: "estimate_generated",
      message: `Drafted estimate ${formatMoney(est.total)} from voice`,
    });
  }

  async function handleRegenerate() {
    if (!estimate) return;
    setGenerating(true);
    resetDerived();
    const est = await services.estimate.regenerate(estimate);
    setEstimate(est);
    setGenerating(false);
    addActivity({
      type: "estimate_generated",
      message: `Regenerated estimate → ${formatMoney(est.total)}`,
    });
  }

  async function handleAskWhy() {
    if (!estimate) return;
    setExplaining(true);
    const text = await services.estimate.explain(estimate);
    setExplanation(text);
    setExplaining(false);
  }

  function handleApprove() {
    if (!estimate) return;
    setEstimate({ ...estimate, status: "approved" });
    addActivity({
      type: "estimate_approved",
      message: `Approved ${estimate.title} — ${formatMoney(estimate.total)}`,
    });
  }

  async function handleAdjustSubmit(newTotal: number, reasons: string[]) {
    if (!estimate) return;
    setSavingAdjust(true);
    debug.trace("adjustment submitted", { newTotal, reasons });

    // 1. Apply the correction to the estimate (pure transform).
    const updated = applyAdjustment(estimate, newTotal, reasons);
    setEstimate(updated);

    // 2. Feed the correction to the (faked) learning service.
    const result = await services.learning.recordAdjustment(
      learningProfile,
      estimate.total,
      newTotal,
      reasons,
    );
    setProfile(result.profile);
    setLearningMessage(result.message);

    // 3. Narrate it in the activity feed.
    addActivity({
      type: "estimate_adjusted",
      message: `Adjusted ${formatMoney(estimate.total)} → ${formatMoney(newTotal)}`,
    });
    addActivity({ type: "profile_updated", message: config.copy.profileUpdated });

    setSavingAdjust(false);
    setAdjusting(false);
  }

  /** Clear anything derived from a specific estimate. */
  function resetDerived() {
    setExplanation(null);
    setAdjusting(false);
    setLearningMessage(null);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Voice → Estimate"
        subtitle="Describe the job out loud. Copilot drafts the estimate."
      />

      <VoiceCapture
        listening={listening}
        transcript={transcript}
        onCapture={handleCapture}
      />

      {generating && (
        <Card>
          <Spinner label="Drafting estimate from your description…" />
        </Card>
      )}

      {estimate && !generating && (
        <>
          <EstimateCard estimate={estimate} />

          {/* Primary controls */}
          {!adjusting && (
            <div className="flex flex-wrap gap-2">
              <Button
                variant="success"
                icon="✓"
                onClick={handleApprove}
                disabled={estimate.status === "approved"}
              >
                {estimate.status === "approved" ? "Approved" : "Approve"}
              </Button>
              <Button
                variant="secondary"
                icon="✏️"
                onClick={() => {
                  setAdjusting(true);
                  setLearningMessage(null);
                }}
              >
                Adjust Price
              </Button>
              <Button variant="secondary" icon="💡" onClick={handleAskWhy}>
                Ask AI Why
              </Button>
              <Button
                variant="ghost"
                icon="↻"
                onClick={handleRegenerate}
              >
                Regenerate
              </Button>
            </div>
          )}

          {adjusting && (
            <AdjustPricePanel
              currentTotal={estimate.total}
              busy={savingAdjust}
              onCancel={() => setAdjusting(false)}
              onSubmit={handleAdjustSubmit}
            />
          )}

          {(explaining || explanation) && (
            <Card title="Why this estimate?" subtitle="Ask AI Why">
              {explaining ? (
                <Spinner label="Thinking…" />
              ) : (
                <pre className="whitespace-pre-wrap font-sans text-sm text-ink">
                  {explanation}
                </pre>
              )}
            </Card>
          )}

          {learningMessage && (
            <LearningMoment
              message={learningMessage}
              profile={learningProfile}
            />
          )}

          {estimate.status === "approved" && (
            <Card>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-ink">
                  Estimate approved. Ready to send and start follow-ups?
                </p>
                <Link href="/follow-up">
                  <Button variant="primary" icon="💬">
                    Go to Follow-up
                  </Button>
                </Link>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
