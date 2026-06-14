/**
 * Button — the one button used everywhere. Variants and sizes are the only
 * knobs; visuals come from theme tokens so restyling is global.
 */

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "success";
type Size = "sm" | "md";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  /** Optional leading glyph/emoji. */
  icon?: ReactNode;
}

const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark border-transparent",
  secondary:
    "bg-surface text-ink hover:bg-brand-soft border-line",
  ghost: "bg-transparent text-ink-muted hover:bg-brand-soft border-transparent",
  danger: "bg-surface text-danger hover:bg-red-50 border-line",
  success: "bg-success text-white hover:brightness-95 border-transparent",
};

const SIZES: Record<Size, string> = {
  sm: "text-sm px-3 py-1.5 gap-1.5",
  md: "text-sm px-4 py-2.5 gap-2",
};

export function Button({
  variant = "secondary",
  size = "md",
  icon,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={cx(
        "inline-flex items-center justify-center rounded-lg border font-medium",
        "transition-colors focus:outline-none focus-visible:ring-2",
        "focus-visible:ring-brand/40 disabled:opacity-50 disabled:cursor-not-allowed",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
