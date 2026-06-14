/**
 * MOCK VoiceService — FAKE.
 * Returns a canned transcript after a simulated delay. A real version would
 * send `audio` to a speech-to-text API. See FAKE_VS_REAL.md → "Voice input".
 */

import { config } from "@/lib/config";
import { debug } from "@/lib/debug";
import { delay } from "@/lib/utils";
import type { VoiceService } from "@/lib/services/types";

const CANNED_TRANSCRIPT =
  "Kitchen remodel. Replace cabinets, quartz countertops, backsplash, " +
  "repaint walls. Customer wants it done within six weeks.";

export const mockVoiceService: VoiceService = {
  async transcribe(audio?: Blob) {
    debug.trace("VoiceService.transcribe (mock)", { hasAudio: !!audio });
    await delay(config.timing.voiceTranscribeMs);
    return CANNED_TRANSCRIPT;
  },
};
