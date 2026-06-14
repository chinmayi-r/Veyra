/** StatCard — a single headline metric on the dashboard. */

import { cx } from "@/lib/utils";

export function StatCard({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: string;
  hint?: string;
  /** Emphasize the hero metric (revenue pipeline). */
  accent?: boolean;
}) {
  return (
    <div
      className={cx(
        "rounded-card border p-4",
        accent
          ? "border-brand bg-brand text-white"
          : "border-line bg-surface",
      )}
    >
      <div
        className={cx(
          "text-xs font-medium uppercase tracking-wide",
          accent ? "text-white/80" : "text-ink-muted",
        )}
      >
        {label}
      </div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
      {hint && (
        <div
          className={cx(
            "mt-1 text-xs",
            accent ? "text-white/80" : "text-ink-muted",
          )}
        >
          {hint}
        </div>
      )}
    </div>
  );
}
