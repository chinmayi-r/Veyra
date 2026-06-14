/**
 * FakeTag — a tiny inline marker for parts of the UI that are simulated.
 *
 * Doubles as honesty in front of customers and a map of what to replace. Every
 * place this appears should also be listed in FAKE_VS_REAL.md. Render is gated
 * by config.features.showDemoBanner so all markers hide together for a "clean"
 * screenshot.
 */

import { config } from "@/lib/config";
import { Badge } from "./Badge";

export function FakeTag({ label = "Simulated" }: { label?: string }) {
  if (!config.features.showDemoBanner) return null;
  return (
    <Badge tone="warning" className="align-middle">
      ⚙︎ {label}
    </Badge>
  );
}
