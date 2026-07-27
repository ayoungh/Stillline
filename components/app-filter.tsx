"use client";

import { type CSSProperties, useMemo, useState } from "react";
import { AppGlyph, Icon } from "@/components/icons";
import type { AppEntry, AppStatus } from "@/content/site";

export function AppFilter({
  apps,
  sceneImage,
}: {
  apps: AppEntry[];
  sceneImage?: string;
}) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<AppStatus>("quieted");

  const filtered = useMemo(() => {
    const normalised = query.trim().toLowerCase();
    return apps.filter(
      (app) =>
        app.status === status &&
        (!normalised || app.name.toLowerCase().includes(normalised)),
    );
  }, [apps, query, status]);

  const quieted = apps.filter((app) => app.status === "quieted").slice(0, 2);
  const available = apps
    .filter((app) => app.status === "available")
    .slice(0, 3);

  return (
    <section className="section app-filter-section" id="demo">
      <div className="section-heading">
        <span className="section-brand">STILL·LINE</span>
        <h2>One decision. The noise falls away.</h2>
        <p>
          Start a session and Stillline quiets the distracting apps while the
          tools you need stay within reach.
        </p>
      </div>
      <div
        className="app-filter-stage"
        style={
          sceneImage
            ? ({
                "--scene-image": `url("${sceneImage}")`,
              } as CSSProperties)
            : undefined
        }
      >
        <div className="filter-status filter-status--quieted">
          <span className="status-label">
            <Icon name="close" /> Quieted
          </span>
          {quieted.map((app) => (
            <div className="status-app" key={app.name}>
              <AppGlyph name={app.glyph} tone="muted" />
              <span>
                <strong>{app.name}</strong>
                <small>Quieted</small>
              </span>
            </div>
          ))}
        </div>
        <div className="filter-phone" aria-label="Focus session phone preview">
          <div className="filter-phone-speaker" />
          <small>During a focus session</small>
          <div className="filter-timer">59:47</div>
          <div className="split-apps">
            {["pin", "message", "music", "calendar", "camera", "notes"].map(
              (glyph, index) => (
                <AppGlyph
                  key={glyph}
                  name={glyph}
                  tone={index < 2 ? "muted" : "normal"}
                />
              ),
            )}
          </div>
        </div>
        <div className="filter-status filter-status--available">
          <span className="status-label">
            <Icon name="check" /> Available
          </span>
          {available.map((app) => (
            <div className="status-app" key={app.name}>
              <AppGlyph name={app.glyph} />
              <span>
                <strong>{app.name}</strong>
                <small>Available</small>
              </span>
            </div>
          ))}
        </div>
        <div className="app-search-panel">
          <label className="app-search">
            <span className="sr-only">Search an app</span>
            <Icon name="search" />
            <input
              type="search"
              aria-label="Search apps"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search an app"
            />
          </label>
          <div className="status-tabs" role="group" aria-label="App status">
            {(["quieted", "available"] as const).map((value) => (
              <button
                className={status === value ? "is-active" : ""}
                key={value}
                type="button"
                aria-pressed={status === value}
                onClick={() => setStatus(value)}
              >
                <Icon name={value === "quieted" ? "close" : "check"} />
                {value === "quieted" ? "Quieted" : "Available"}
              </button>
            ))}
          </div>
          <div
            className="app-results"
            role="region"
            aria-label="Filtered apps"
            aria-live="polite"
          >
            {filtered.length ? (
              filtered.slice(0, 4).map((app) => (
                <div className="app-result" key={app.name}>
                  <AppGlyph
                    name={app.glyph}
                    tone={app.status === "quieted" ? "muted" : "normal"}
                  />
                  <strong>{app.name}</strong>
                  <span className={`result-status result-status--${app.status}`}>
                    <Icon name={app.status === "quieted" ? "close" : "check"} />
                    {app.status === "quieted" ? "Quieted" : "Available"}
                  </span>
                </div>
              ))
            ) : (
              <p className="empty-result">
                No matching {status === "quieted" ? "quieted" : "available"}{" "}
                apps.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
