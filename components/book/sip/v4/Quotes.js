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
 * reduced motion; a pause button stops it for good (touch screens can't
 * hover). Changes the visitor makes are announced to screen readers.
 * Without JavaScript every quote shows, stacked; one-at-a-time starts once
 * the component is running (is-ready).
 */
export default function Quotes() {
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(true);
  const [stopped, setStopped] = useState(false);
  const [ready, setReady] = useState(false);
  const [announce, setAnnounce] = useState(false);
  const box = useRef(null);
  const startX = useRef(null);
  const n = TESTIMONIALS.length;
  const go = useCallback((d) => setAt((i) => (i + d + n) % n), [n]);
  // A change the visitor made: say it aloud. Autoplay changes stay quiet.
  const goByHand = (d) => {
    setAnnounce(true);
    go(d);
  };
  const pickByHand = (i) => {
    setAnnounce(true);
    setAt(i);
  };

  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    setReady(true);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const playing = visible && !paused && !still && !stopped;
  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setTimeout(() => {
      setAnnounce(false);
      go(1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [playing, at, go]);

  return (
    <div
      ref={box}
      className={`v4-quotes ${ready ? 'is-ready' : ''} ${playing ? 'is-playing' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      // Swipe on touch only: with a mouse, a drag is selecting text.
      onPointerDown={(e) => {
        startX.current = e.pointerType === 'mouse' ? null : e.clientX;
      }}
      onPointerCancel={() => {
        startX.current = null;
      }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 40) goByHand(dx < 0 ? 1 : -1);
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

      <div className="v4-quote-stage" aria-live={announce ? 'polite' : 'off'}>
        {TESTIMONIALS.map((t, i) => (
          <figure key={t.name} className={`v4-quote ${i === at ? 'is-active' : ''}`} aria-hidden={ready && i !== at}>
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
        <button type="button" className="v4-round" aria-label="Previous story" onClick={() => goByHand(-1)}>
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
              onClick={() => pickByHand(i)}
            >
              <span key={i === at ? `on-${at}` : 'off'} />
            </button>
          ))}
        </div>
        {!still && (
          <button
            type="button"
            className="v4-round"
            aria-label={stopped ? 'Play stories' : 'Pause stories'}
            aria-pressed={stopped}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? (
              <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M6 4l10 6-10 6z" fill="currentColor" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M6 4h3v12H6zM11 4h3v12h-3z" fill="currentColor" />
              </svg>
            )}
          </button>
        )}
        <button type="button" className="v4-round" aria-label="Next story" onClick={() => goByHand(1)}>
          <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M7.5 4.5L13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
