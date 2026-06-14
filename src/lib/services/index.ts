/**
 * SERVICE REGISTRY — the single swap point between fake and real intelligence.
 *
 * Import `services` from here anywhere you need an AI capability:
 *     import { services } from "@/lib/services";
 *     const estimate = await services.estimate.generate({ ... });
 *
 * Which implementation you get is decided ONLY by config.features.useRealAI.
 * Nothing else in the app needs to know whether results are real or faked.
 */

import { config } from "@/lib/config";
import type { Services } from "./types";
import { mockServices } from "./mock";
import { realServices } from "./real";

export const services: Services = config.features.useRealAI
  ? realServices
  : mockServices;

export type { Services } from "./types";
