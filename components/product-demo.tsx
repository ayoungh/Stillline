"use client";

import {
  type CSSProperties,
  type FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { AppGlyph, Icon } from "@/components/icons";

type Schedule = {
  name: string;
  time: string;
};

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${(seconds % 60).toString().padStart(2, "0")}`;
}

export function ProductDemo({
  compact = false,
  sceneImage,
}: {
  compact?: boolean;
  sceneImage?: string;
}) {
  const [seconds, setSeconds] = useState(3587);
  const [running, setRunning] = useState(true);
  const [schedules, setSchedules] = useState<Schedule[]>([
    { name: "Deep work", time: "9:00 – 11:00 am" },
    { name: "Personal time", time: "6:00 – 8:00 pm" },
  ]);
  const [notice, setNotice] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!running || seconds <= 0) return;
    const interval = window.setInterval(
      () => setSeconds((value) => Math.max(0, value - 1)),
      1000,
    );
    return () => window.clearInterval(interval);
  }, [running, seconds]);

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  function openDialog() {
    dialogRef.current?.showModal();
    window.setTimeout(() => nameRef.current?.focus(), 0);
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  function submitSchedule(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "Focus time");
    const time = String(form.get("time") || "2:00 – 3:00 pm");
    setSchedules((current) => [...current, { name, time }]);
    setNotice(`${name} schedule added`);
    closeDialog();
    event.currentTarget.reset();
  }

  return (
    <div
      className={`product-stage ${compact ? "product-stage--compact" : ""}`}
      style={
        sceneImage
          ? ({
              "--scene-image": `url("${sceneImage}")`,
            } as CSSProperties)
          : undefined
      }
    >
      <div className="laptop" aria-label="Stillline desktop app demo">
        <div className="laptop-camera" aria-hidden="true" />
        <div className="desktop-app">
          <aside className="app-sidebar">
            <strong>STILL·LINE</strong>
            <nav aria-label="Product preview">
              <span className="sidebar-item sidebar-item--active">
                <Icon name="grid" /> Overview
              </span>
              <span className="sidebar-item">
                <Icon name="clock" /> Sessions
              </span>
              <span className="sidebar-item">
                <Icon name="calendar" /> Schedule
              </span>
              <span className="sidebar-item">
                <Icon name="shield" /> Settings
              </span>
            </nav>
            <div className="time-saved">
              <small>Time saved</small>
              <strong>18h 42m</strong>
              <span>This week</span>
              <svg viewBox="0 0 100 32" aria-hidden="true">
                <path d="M2 28c18 0 18-12 33-8 15 5 18-8 30-5 14 4 15-11 33-13" />
              </svg>
            </div>
          </aside>
          <div className="app-main">
            <div className="focus-card">
              <div className="focus-card-heading">
                <div>
                  <strong>Focus Session</strong>
                  <span>Deep work · 60 min</span>
                </div>
                <span className="active-dot">Active</span>
              </div>
              <div className="desktop-timer">
                <span>{formatTime(seconds)}</span>
                <small>Stay present</small>
              </div>
              <button
                className="soft-button focus-ring"
                type="button"
                onClick={() => setRunning((value) => !value)}
              >
                <Icon name={running ? "pause" : "play"} />
                {running ? "Pause" : "Resume"}
              </button>
              <div className="allowed-apps">
                <span>Available apps</span>
                <div>
                  {["pin", "message", "music", "calendar"].map((glyph) => (
                    <AppGlyph key={glyph} name={glyph} />
                  ))}
                </div>
              </div>
            </div>
            <div className="schedule-card">
              <div className="schedule-heading">
                <strong>Schedule</strong>
                <span>Today</span>
              </div>
              <div className="schedule-list">
                {schedules.slice(-3).map((schedule, index) => (
                  <div
                    className={`schedule-row ${index === 0 ? "schedule-row--active" : ""}`}
                    key={`${schedule.name}-${schedule.time}`}
                  >
                    <span>
                      <strong>{schedule.name}</strong>
                      <small>{schedule.time}</small>
                    </span>
                    {index === 0 ? <em>Active</em> : null}
                  </div>
                ))}
              </div>
              <button
                className="new-session focus-ring"
                type="button"
                onClick={openDialog}
              >
                <Icon name="plus" />
                New schedule
              </button>
            </div>
          </div>
        </div>
        <div className="laptop-base" aria-hidden="true" />
      </div>

      <div className="desktop-phone" aria-hidden="true">
        <div className="mini-phone-speaker" />
        <strong>Focus Session</strong>
        <small>Deep work · 60 min</small>
        <div className="mini-timer">{formatTime(seconds)}</div>
        <div className="mini-apps">
          {["pin", "message", "music", "calendar", "camera", "notes"].map(
            (glyph) => (
              <AppGlyph key={glyph} name={glyph} />
            ),
          )}
        </div>
      </div>

      <dialog
        className="schedule-dialog"
        ref={dialogRef}
        aria-labelledby="schedule-dialog-title"
        onCancel={closeDialog}
      >
        <form onSubmit={submitSchedule}>
          <div className="dialog-heading">
            <div>
              <small>New schedule</small>
              <h3 id="schedule-dialog-title">Make focus automatic.</h3>
            </div>
            <button
              className="icon-button focus-ring"
              type="button"
              aria-label="Close schedule dialog"
              onClick={closeDialog}
            >
              <Icon name="close" />
            </button>
          </div>
          <label>
            Schedule name
            <input
              ref={nameRef}
              name="name"
              placeholder="Deep work"
              required
            />
          </label>
          <label>
            Time
            <select name="time" defaultValue="2:00 – 3:00 pm">
              <option>7:00 – 8:00 am</option>
              <option>9:00 – 11:00 am</option>
              <option>2:00 – 3:00 pm</option>
              <option>6:00 – 8:00 pm</option>
            </select>
          </label>
          <fieldset>
            <legend>Days</legend>
            <div className="day-options">
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
                <label key={day}>
                  <input type="checkbox" defaultChecked />
                  <span>{day}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="dialog-actions">
            <button
              className="button button--ghost focus-ring"
              type="button"
              onClick={closeDialog}
            >
              Cancel
            </button>
            <button className="button button--dark focus-ring" type="submit">
              Add schedule
            </button>
          </div>
        </form>
      </dialog>
      <p className="toast" role="status" aria-live="polite">
        {notice}
      </p>
    </div>
  );
}
