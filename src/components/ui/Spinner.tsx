/** Spinner — inline loading indicator with an optional label. */

import { cx } from "@/lib/utils";

export function Spinner({
  label,
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <span className={cx("inline-flex items-center gap-2 text-ink-muted", className)}>
      <span
        className="h-4 w-4 animate-spin rounded-full border-2 border-line border-t-brand"
        aria-hidden
      />
      {label && <span className="text-sm">{label}</span>}
    </span>
  );
}
