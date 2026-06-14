"use client";

/**
 * AdjustPricePanel — the heart of the learning loop's *input* side.
 *
 * The contractor types a new total; based on whether it went up or down we show
 * the matching "Why?" reason chips (from config.adjustmentReasons). Submitting
 * hands the correction + reasons up to the page, which calls the learning
 * service. The reason chips are the training signal the product is built on.
 */

import { useState } from "react";
import { config } from "@/lib/config";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

interface AdjustPricePanelProps {
  currentTotal: number;
  busy?: boolean;
  onCancel: () => void;
  onSubmit: (newTotal: number, reasons: string[]) => void;
}

export function AdjustPricePanel({
  currentTotal,
  busy,
  onCancel,
  onSubmit,
}: AdjustPricePanelProps) {
  const [value, setValue] = useState<string>(String(currentTotal));

  const newTotal = Number(value) || 0;
  const direction =
    newTotal > currentTotal
      ? "increase"
      : newTotal < currentTotal
        ? "decrease"
        : null;

  // Reason set follows the direction of the change.
  const reasonOptions = direction
    ? config.adjustmentReasons[direction]
    : [];
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(id: string) {
    setSelected((cur) =>
      cur.includes(id) ? cur.filter((r) => r !== id) : [...cur, id],
    );
  }

  const canSubmit = direction !== null && selected.length > 0 && !busy;

  return (
    <div className="rounded-card border border-brand/40 bg-brand-soft/40 p-5">
      <h4 className="font-semibold text-ink">Adjust price</h4>

      <div className="mt-3 flex items-center gap-3 text-sm">
        <span className="text-ink-muted">{formatMoney(currentTotal)}</span>
        <span aria-hidden>→</span>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted">
            $
          </span>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-36 rounded-lg border border-line bg-surface py-2 pl-7 pr-3 font-medium tabular-nums focus:border-brand focus:outline-none"
            min={0}
            step={config.estimating.roundToNearest}
          />
        </div>
      </div>

      {direction && (
        <div className="mt-4">
          <p className="text-sm font-medium text-ink">
            Why {direction === "increase" ? "higher" : "lower"}?
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {reasonOptions.map((r) => (
              <button
                key={r.id}
                onClick={() => toggle(r.id)}
                className={cx(
                  "rounded-full border px-3 py-1 text-sm transition-colors",
                  selected.includes(r.id)
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-surface text-ink hover:bg-brand-soft",
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5 flex gap-2">
        <Button
          variant="primary"
          disabled={!canSubmit}
          onClick={() => onSubmit(newTotal, selected)}
        >
          {busy ? "Saving…" : "Save & teach Copilot"}
        </Button>
        <Button variant="ghost" onClick={onCancel} disabled={busy}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
