"use client";

import { useState } from "react";

export function NewsStrip({ items, total = 8 }) {
  const [active, setActive] = useState(0);
  return (
    <div className="news" id="news">
      <div className="strip-tab">
        <span className="vertical">News</span>
        <small>{active + 1} / {total}</small>
      </div>
      <div className="news-grid">
        {items.map((item, i) => (
          <a
            href={item.href ?? "#news"}
            className={`news-item ${i === active ? "on" : ""}`}
            key={item.title}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <span className="news-bar" aria-hidden="true" />
            <span className="vertical">{item.tag} &rsquo;</span>
            <span className="news-text">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <time>{item.date}</time>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function EventsStrip({ items }) {
  const [open, setOpen] = useState(null);
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className={`events ${collapsed ? "collapsed" : ""}`} id="events">
      <div className="events-tab"><span className="vertical">Events</span></div>
      <div className="events-grid">
        {items.map((ev, i) => (
          <div
            className={`event ${open === i ? "open" : ""}`}
            key={ev.when}
            onMouseEnter={() => setOpen(i)}
            onMouseLeave={() => setOpen(null)}
            onFocus={() => setOpen(i)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null); }}
          >
            <img className="event-photo" src={ev.image} alt="" style={{ objectPosition: ev.focus ?? "center" }} />
            <div className="event-body">
              <h3>{ev.title[0]}<br />{ev.title[1]}</h3>
              <time>{ev.when}</time>
            </div>
            {i === items.length - 1 && (
              <button
                type="button"
                className="event-collapse"
                aria-label={collapsed ? "Expand events" : "Collapse events"}
                aria-expanded={!collapsed}
                onClick={() => setCollapsed((c) => !c)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 15l7-7 7 7" /></svg>
              </button>
            )}

            {/* Popover card, shown on hover / focus */}
            <div className="event-card" aria-hidden={open !== i}>
              <div className="event-card-media" style={{ backgroundImage: `url(${ev.image})`, backgroundPosition: ev.focus ?? "center" }} />
              <div className="event-card-body">
                <h4>{ev.title[0]}<br />{ev.title[1]}</h4>
                <time>{ev.when}</time>
                <div className="event-meta">
                  <span>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
                    {ev.where}
                  </span>
                  <span>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M20 12l-8 8-8-8 8-8z" /></svg>
                    {ev.price}
                  </span>
                </div>
              </div>
              <a className="event-card-cta" href={ev.href} tabIndex={open === i ? 0 : -1}>Get info &amp; reservation</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
