"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const AUTOPLAY_MS = 6000;

export default function TrackSlider({ tracks, admissions }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const listRef = useRef(null);

  const go = useCallback((i) => setActive((i + tracks.length) % tracks.length), [tracks.length]);

  // Autoplay, paused while the user is hovering or has focus inside the slider.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % tracks.length), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, tracks.length]);

  const onKey = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(active + 1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(active - 1); }
    if (e.key === "Home") { e.preventDefault(); go(0); }
    if (e.key === "End") { e.preventDefault(); go(tracks.length - 1); }
  };

  return (
    <div
      className="slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
    >
      <div className="slider-panels" ref={listRef} role="tablist" aria-label="Career tracks" onKeyDown={onKey}>
        {tracks.map((t, i) => {
          const open = i === active;
          const href = t.href ?? `${admissions}?subject=${encodeURIComponent(`${t.name} waitlist`)}`;
          return (
            <article
              key={t.n}
              className={`panel tone-${i % 5} ${open ? "open" : ""}`}
              role="tab"
              aria-selected={open}
              tabIndex={open ? 0 : -1}
              onClick={() => go(i)}
              onMouseEnter={() => go(i)}
            >
              <div className="panel-art" aria-hidden="true" style={t.image ? { backgroundImage: `url(${t.image})`, backgroundPosition: t.focus ?? "center" } : undefined} />

              {/* Collapsed state: vertical tab */}
              <div className="panel-tab" aria-hidden={open}>
                <span className={`panel-chip ${t.live ? "live" : ""}`}>{t.name}</span>
                <span className="panel-index">{t.n}</span>
              </div>

              {/* Expanded state */}
              <div className="panel-body" aria-hidden={!open}>
                <div className="panel-top">
                  <span className="label on-dark">Track {t.n}</span>
                  <span className={`pill ${t.live ? "live" : "ghost"}`}>{t.live ? "Enrolling" : "Next intake"}</span>
                </div>
                <h3>{t.name}</h3>
                <p>{t.body}</p>
                <div className="panel-foot">
                  <a className="caps-link" href={href} onClick={(e) => e.stopPropagation()} tabIndex={open ? 0 : -1}>
                    {t.cta ?? "Join the waitlist →"}
                  </a>
                  <span className="panel-stat">
                    <b>{t.weeks ?? 12}</b><small>weeks</small>
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="slider-bar">
        <div className="slider-dots" aria-hidden="true">
          {tracks.map((t, i) => (
            <button type="button" key={t.n} className={i === active ? "on" : ""} onClick={() => go(i)} tabIndex={-1} />
          ))}
        </div>
        <span className="slider-count">
          <b>{String(active + 1).padStart(2, "0")}</b> / {String(tracks.length).padStart(2, "0")}
        </span>
        <div className="slider-arrows">
          <button type="button" aria-label="Previous track" onClick={() => go(active - 1)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" aria-label="Next track" onClick={() => go(active + 1)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
