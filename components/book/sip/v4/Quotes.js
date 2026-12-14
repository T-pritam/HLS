'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Photo, SampleTag } from './ui';
import { RATING, TESTIMONIALS } from '@/lib/book/sip-extras.mjs';

const AUTOPLAY_MS = 7000;

function Star() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 1.8l2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z" fill="currentColor" />
    </svg>
  );
}

/**
 * Student stories, one at a time: a large quote with the student's photo,
 * arrows, swipe, and a slow autoplay whose progress shows under the quote.
 * Autoplay pauses while hovered, focused or off screen, and never runs with
 * reduced motion. Every quote stays in the page; only the active one shows.
 */
export default function Quotes() {
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(true);
  const box = useRef(null);
  const startX = useRef(null);
  const n = TESTIMONIALS.length;
  const go = useCallback((d) => setAt((i) => (i + d + n) % n), [n]);

  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const playing = visible && !paused && !still;
  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [playing, at, go]);

  return (
    <div
      ref={box}
      className={`v4-quotes ${playing ? 'is-playing' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={(e) => {
        startX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      }}
      data-reveal
    >
      <p className="v4-rating">
        <span className="v4-rating-stars" aria-hidden="true">
          <Star />
          <Star />
          <Star />
          <Star />
          <Star />
        </span>
        <strong>{RATING.value}</strong>
        <span>{RATING.label}</span>
        <span className="v4-rating-count">{RATING.count}</span>
        <SampleTag show={RATING.sample} />
      </p>

      <div className="v4-quote-stage">
        {TESTIMONIALS.map((t, i) => (
          <figure key={t.name} className={`v4-quote ${i === at ? 'is-active' : ''}`} aria-hidden={i !== at}>
            <span className="v4-quote-face">
              <Photo name={t.photo} kind="portrait" sizes="120px" />
            </span>
            <div>
              <blockquote className="v4-quote-text">{t.quote}</blockquote>
              <figcaption className="v4-quote-who">
                <strong>{t.name}</strong>
                <span>{t.level}</span>
                <span>{t.city}</span>
                <SampleTag show={t.sample} />
              </figcaption>
            </div>
          </figure>
        ))}
      </div>

      <div className="v4-quote-nav">
        <button type="button" className="v4-round" aria-label="Previous story" onClick={() => go(-1)}>
          <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="v4-quote-dots">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-label={`Story ${i + 1}`}
              aria-current={i === at || undefined}
              className={i === at ? 'is-on' : ''}
              onClick={() => setAt(i)}
            >
              <span key={i === at ? `on-${at}` : 'off'} />
            </button>
          ))}
        </div>
        <button type="button" className="v4-round" aria-label="Next story" onClick={() => go(1)}>
          <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M7.5 4.5L13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
