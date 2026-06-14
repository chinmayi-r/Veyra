"use client";

/**
 * AiDraftCard — an AI-suggested message the contractor can Send, Edit, Skip, or
 * Schedule. Used for both the initial follow-up and the reply suggestion; which
 * secondary actions appear is controlled by props.
 *
 * The draft itself is FAKE (templated by the mock follow-up service).
 */

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FakeTag } from "@/components/ui/FakeTag";

interface AiDraftCardProps {
  draft: string;
  busy?: boolean;
  showSkip?: boolean;
  showSchedule?: boolean;
  onSend: (text: string) => void;
  onSkip?: () => void;
  onSchedule?: () => void;
}

export function AiDraftCard({
  draft,
  busy,
  showSkip,
  showSchedule,
  onSend,
  onSkip,
  onSchedule,
}: AiDraftCardProps) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(draft);

  return (
    <Card
      title="✍️ Copilot drafted a message"
      action={<FakeTag label="AI-drafted" />}
    >
      {editing ? (
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm focus:border-brand focus:outline-none"
        />
      ) : (
        <p className="rounded-lg bg-canvas px-4 py-3 text-sm text-ink">{text}</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          variant="primary"
          icon="➤"
          disabled={busy}
          onClick={() => onSend(text)}
        >
          {busy ? "Sending…" : "Send"}
        </Button>
        <Button
          variant="secondary"
          icon="✏️"
          onClick={() => setEditing((e) => !e)}
        >
          {editing ? "Done editing" : "Edit"}
        </Button>
        {showSkip && (
          <Button variant="ghost" onClick={onSkip}>
            Skip
          </Button>
        )}
        {showSchedule && (
          <Button variant="ghost" icon="🕑" onClick={onSchedule}>
            Schedule Later
          </Button>
        )}
      </div>
    </Card>
  );
}
