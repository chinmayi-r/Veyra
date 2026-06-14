/** EstimateCard — presents a draft estimate's line items, total, and timeline. */

import { config } from "@/lib/config";
import { formatMoney, formatTimeline } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FakeTag } from "@/components/ui/FakeTag";
import type { Estimate } from "@/types";

const CATEGORY_LABEL: Record<string, string> = {
  labor: "Labor",
  materials: "Materials",
  contingency: "Contingency",
};

const STATUS_TONE = {
  draft: "neutral",
  approved: "success",
  sent: "brand",
  accepted: "success",
  rejected: "danger",
  ghosted: "warning",
} as const;

export function EstimateCard({ estimate }: { estimate: Estimate }) {
  return (
    <Card
      title={`Draft Estimate — ${estimate.title}`}
      action={
        <div className="flex items-center gap-2">
          <FakeTag label="AI-generated" />
          <Badge tone={STATUS_TONE[estimate.status]}>
            {estimate.status === "draft" ? "Draft" : estimate.status}
          </Badge>
        </div>
      }
    >
      <dl className="space-y-2">
        {estimate.lineItems.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <dt className="text-ink-muted">
              {CATEGORY_LABEL[item.category] ?? item.label}
            </dt>
            <dd className="font-medium text-ink tabular-nums">
              {formatMoney(item.amount)}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
        <span className="font-semibold text-ink">Total Estimate</span>
        <span className="text-xl font-semibold text-ink tabular-nums">
          {formatMoney(estimate.total)}
        </span>
      </div>

      <div className="mt-3 text-sm text-ink-muted">
        Timeline:{" "}
        <span className="font-medium text-ink">
          {formatTimeline(estimate.timeline)}
        </span>
      </div>

      {estimate.adjustments.length > 0 && (
        <p className="mt-3 text-xs text-ink-muted">
          Adjusted {estimate.adjustments.length}× — contingency rate{" "}
          {(config.estimating.contingencyRate * 100).toFixed(0)}%
        </p>
      )}
    </Card>
  );
}
