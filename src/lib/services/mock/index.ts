/** Bundles the mock implementations into one Services object. */

import type { Services } from "@/lib/services/types";
import { mockVoiceService } from "./voice";
import { mockEstimateService } from "./estimate";
import { mockLearningService } from "./learning";
import { mockFollowUpService } from "./followUp";

export const mockServices: Services = {
  voice: mockVoiceService,
  estimate: mockEstimateService,
  learning: mockLearningService,
  followUp: mockFollowUpService,
};
