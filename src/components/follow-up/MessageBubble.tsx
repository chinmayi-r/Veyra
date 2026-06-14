/** MessageBubble — one message in the follow-up conversation thread. */

import { cx } from "@/lib/utils";
import { formatShortDate } from "@/lib/format";
import type { FollowUpMessage } from "@/types";

const ROLE_META = {
  contractor: { name: "You", align: "right", bubble: "bg-brand text-white" },
  ai: { name: "Copilot", align: "left", bubble: "bg-brand-soft text-ink" },
  customer: { name: "Customer", align: "left", bubble: "bg-canvas text-ink" },
} as const;

export function MessageBubble({ message }: { message: FollowUpMessage }) {
  const meta = ROLE_META[message.role];
  const isRight = meta.align === "right";

  return (
    <div className={cx("flex", isRight ? "justify-end" : "justify-start")}>
      <div className={cx("max-w-[80%]", isRight ? "text-right" : "text-left")}>
        <div className="mb-1 text-xs text-ink-muted">
          {meta.name} · {formatShortDate(message.createdAt)}
        </div>
        <div
          className={cx(
            "inline-block rounded-2xl px-4 py-2 text-sm",
            meta.bubble,
          )}
        >
          {message.body}
        </div>
      </div>
    </div>
  );
}
