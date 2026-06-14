"use client";

/**
 * VoiceCapture — the 🎤 entry point for Demo Flow 1.
 *
 * FAKE: pressing the mic doesn't record audio; it calls the (mock) voice
 * service which returns a canned transcript after a simulated delay. The button
 * animates while "listening" so the demo reads as real. See FAKE_VS_REAL.md.
 */

import { cx } from "@/lib/utils";
import { FakeTag } from "@/components/ui/FakeTag";

interface VoiceCaptureProps {
  /** True while transcription is in flight. */
  listening: boolean;
  /** The transcript once available (empty before first capture). */
  transcript: string;
  onCapture: () => void;
}

export function VoiceCapture({
  listening,
  transcript,
  onCapture,
}: VoiceCaptureProps) {
  return (
    <div className="rounded-card border border-line bg-surface p-6 text-center">
      <button
        onClick={onCapture}
        disabled={listening}
        className={cx(
          "mx-auto grid h-20 w-20 place-items-center rounded-full text-3xl text-white transition",
          "focus:outline-none focus-visible:ring-4 focus-visible:ring-brand/30",
          listening
            ? "animate-pulse bg-danger"
            : "bg-brand hover:bg-brand-dark",
        )}
        aria-label="Record job description"
      >
        🎤
      </button>

      <p className="mt-4 font-medium text-ink">
        {listening
          ? "Listening…"
          : transcript
            ? "Tap to record again"
            : "Tap and describe the job"}
      </p>
      <div className="mt-1">
        <FakeTag label="Simulated voice" />
      </div>

      {transcript && (
        <blockquote className="mt-4 rounded-lg bg-canvas px-4 py-3 text-left text-sm italic text-ink">
          “{transcript}”
        </blockquote>
      )}
    </div>
  );
}
