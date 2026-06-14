/**
 * Tiny logging helper. Gated by config.features.enableDebugLog so we can sprinkle
 * informative logs through the (faked) service layer and turn them all off from
 * one switch. Prefixes every line so demo logs are easy to spot in the console.
 */

import { config } from "@/lib/config";

const PREFIX = "[copilot]";

export const debug = {
  log(...args: unknown[]) {
    if (config.features.enableDebugLog) console.log(PREFIX, ...args);
  },
  warn(...args: unknown[]) {
    if (config.features.enableDebugLog) console.warn(PREFIX, ...args);
  },
  /** Use for the "behind the scenes" narration that makes the demo legible. */
  trace(label: string, detail?: unknown) {
    if (!config.features.enableDebugLog) return;
    if (detail === undefined) console.log(`${PREFIX} → ${label}`);
    else console.log(`${PREFIX} → ${label}`, detail);
  },
};
