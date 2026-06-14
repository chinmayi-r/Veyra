/** Card — the standard surface for grouped content. */

import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Optional header row. */
  title?: ReactNode;
  subtitle?: ReactNode;
  /** Optional right-aligned header content (e.g. a badge or button). */
  action?: ReactNode;
}

export function Card({ children, className, title, subtitle, action }: CardProps) {
  const hasHeader = title || subtitle || action;
  return (
    <div
      className={cx(
        "rounded-card border border-line bg-surface shadow-sm",
        className,
      )}
    >
      {hasHeader && (
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            {title && <h3 className="font-semibold text-ink">{title}</h3>}
            {subtitle && (
              <p className="mt-0.5 text-sm text-ink-muted">{subtitle}</p>
            )}
          </div>
          {action}
        </div>
      )}
      <div className="px-5 py-4">{children}</div>
    </div>
  );
}
