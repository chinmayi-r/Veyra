"use client";

/**
 * LearningMoment — the payoff screen after a correction.
 *
 * Shows the (hardcoded) acknowledgement, visualizes the "behind the scenes"
 * pipeline, and — once enough corrections exist — the personalized insight.
 * This is the moment we're watching customers react to. EVERYTHING here is
 * faked; see FAKE_VS_REAL.md → "Learning engine".
 */

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FakeTag } from "@/components/ui/FakeTag";
import type { LearningProfile } from "@/types";

const PIPELINE = [
  "Original Estimate",
  "Human Correction",
  "Reason Captured",
  "Preference Profile Updated",
];

export function LearningMoment({
  message,
  profile,
}: {
  message: string;
  profile: LearningProfile;
}) {
  return (
    <Card
      title="🧠 Copilot is learning your pricing"
      action={<FakeTag label="Learning is simulated" />}
    >
      <p className="rounded-lg bg-brand-soft px-4 py-3 font-medium text-brand-dark">
        {message}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
        {PIPELINE.map((step, i) => (
          <span key={step} className="flex items-center gap-2">
            <span className="rounded-full border border-line bg-canvas px-2.5 py-1">
              {step}
            </span>
            {i < PIPELINE.length - 1 && <span aria-hidden>↓</span>}
          </span>
        ))}
      </div>

      {profile.insight && (
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-line bg-canvas px-4 py-3">
          <span aria-hidden>📈</span>
          <p className="text-sm text-ink">{profile.insight}</p>
        </div>
      )}

      {profile.sampleSize > 0 && (
        <div className="mt-3">
          <Badge tone="neutral">
            {profile.sampleSize} correction
            {profile.sampleSize === 1 ? "" : "s"} learned
          </Badge>
        </div>
      )}
    </Card>
  );
}
