"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const AUTOPLAY_MS = 7000;

export default function HeroSlider({ slides }) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(null);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);

  const go = useCallback((i) => {
    setActive((cur) => {
      const next = (i + slides.length) % slides.length;
      if (next !== cur) setPrev(cur);
      return next;
    });
  }, [slides.length]);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(() => go(active + 1), AUTOPLAY_MS);
    return () => clearInterval(timer.current);
  }, [active, paused, go]);

  // Drop the outgoing slide once its fade has finished so it stops painting.
  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), 1400);
    return () => clearTimeout(t);
  }, [prev, active]);

  const onKey = (e) => {
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
  };

  const slide = slides[active];

  return (
    <>
      <div className="hero-slides" aria-hidden="true">
        {slides.map((s, i) => (
          <div
            key={s.image}
            className={`hero-slide ${i === active ? "is-active" : ""} ${i === prev ? "is-leaving" : ""}`}
            style={{ backgroundImage: `url(${s.image})`, backgroundPosition: s.focus ?? "center" }}
          />
        ))}
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div
        className="hero-body"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
        onKeyDown={onKey}
      >
        <div className="hero-quote" key={active}>
          <span className="mark" aria-hidden="true">&ldquo;</span>
          <div className="hero-copy">
            <span className="hero-kicker">{slide.kicker}</span>
            <h1>{slide.title[0]}<br />{slide.title[1]}</h1>
            <p>{slide.body}</p>
            <div className="hero-actions">
              <a className="btn-outline" href={slide.href}>
                {slide.cta}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M8 4l8 8-8 8" /></svg>
              </a>
              {slide.note && <span className="hero-note">{slide.note}</span>}
            </div>
          </div>
        </div>

        <div className="hero-rail" role="tablist" aria-label="Hero slides">
          <button type="button" className="rail-btn" aria-label="Previous slide" onClick={() => go(active - 1)}>
            <svg width="13" height="13" viewBox="0 0 24 24"><path d="M12 5l7 7H5l7-7z" fill="currentColor" /></svg>
          </button>
          {slides.map((s, i) => (
            <button
              type="button"
              key={s.image}
              role="tab"
              aria-selected={i === active}
              aria-label={`Slide ${i + 1}: ${s.title.join(" ")}`}
              className={`rail-dot ${i === active ? "on" : ""}`}
              onClick={() => go(i)}
            />
          ))}
          <span className="rail-count">{String(active + 1).padStart(2, "0")}</span>
        </div>
      </div>
    </>
  );
}
