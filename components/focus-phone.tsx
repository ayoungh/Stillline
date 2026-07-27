"use client";

import { AppGlyph, Icon } from "@/components/icons";

export function FocusPhone({
  compact = false,
  seconds = 3587,
}: {
  compact?: boolean;
  seconds?: number;
}) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  const time = `${minutes}:${remainder.toString().padStart(2, "0")}`;

  return (
    <div className={`focus-phone ${compact ? "focus-phone--compact" : ""}`}>
      <div className="phone-speaker" />
      <div className="phone-status">
        <span>9:41</span>
        <span aria-hidden="true">•••</span>
      </div>
      <div className="phone-session-label">
        <strong>Focus Session</strong>
        <span>Deep work · 60 min</span>
      </div>
      <div className="phone-timer">
        <span>{time}</span>
        <small>Stay present</small>
      </div>
      <div className="phone-pause">
        <Icon name="pause" />
        Pause
      </div>
      <div className="phone-app-label">Available now</div>
      <div className="phone-apps">
        {["pin", "message", "music", "calendar", "camera", "notes"].map(
          (glyph) => (
            <AppGlyph key={glyph} name={glyph} />
          ),
        )}
      </div>
      <div className="phone-home" />
    </div>
  );
}
