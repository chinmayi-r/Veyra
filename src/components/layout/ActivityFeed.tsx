"use client";

/**
 * ActivityFeed — the on-screen "behind the scenes" / debug log.
 *
 * Mirrors the store's activity events. Two jobs:
 *   1. Demo legibility — shows the pipeline ("Reason captured → Profile updated")
 *      so a customer can *see* the secret sauce working.
 *   2. Debugging — a visible trail of what the app did, complementing console logs.
 *
 * Hidden entirely when config.features.showActivityFeed is false.
 */

import { config } from "@/lib/config";
import { useDemo } from "@/lib/store";
import { formatTime } from "@/lib/format";
import { Button } from "@/components/ui/Button";

const ICON: Record<string, string> = {
  estimate_generated: "🧮",
  estimate_adjusted: "✏️",
  estimate_approved: "✅",
  estimate_sent: "📤",
  followup_sent: "💬",
  reply_received: "📥",
  profile_updated: "🧠",
  info: "•",
};

export function ActivityFeed() {
  const { activity, reset } = useDemo();
  if (!config.features.showActivityFeed) return null;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-4 pt-4">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Activity
        </h2>
        <Button size="sm" variant="ghost" onClick={reset} title="Reset demo">
          Reset
        </Button>
      </div>

      <div className="mt-2 flex-1 space-y-2 overflow-y-auto px-4 pb-4">
        {activity.length === 0 ? (
          <p className="text-sm text-ink-muted">
            Actions you take in the demo show up here.
          </p>
        ) : (
          activity.map((e) => (
            <div
              key={e.id}
              className="rounded-lg border border-line bg-canvas px-3 py-2 text-sm"
            >
              <div className="flex items-center gap-2">
                <span aria-hidden>{ICON[e.type] ?? "•"}</span>
                <span className="text-ink">{e.message}</span>
              </div>
              <span className="mt-0.5 block text-xs text-ink-muted">
                {formatTime(e.createdAt)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
