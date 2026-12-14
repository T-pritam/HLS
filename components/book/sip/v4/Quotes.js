'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { SampleTag } from './ui';
import { RATING, TESTIMONIALS, initials } from '@/lib/book/sip-extras.mjs';

function Stars({ size = 16 }) {
  return (
    <span className="v4-stars" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20">
          <path d="M10 1.8l2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

function Chevron({ back = false }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d={back ? 'M12.5 4.5L7 10l5.5 5.5' : 'M7.5 4.5L13 10l-5.5 5.5'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Student stories as review cards in a row the visitor swipes (native
 * scroll, snapping card by card). Each card: the words, the name and the
 * result, with initials in place of a photo. Arrows move one card and grey out at
 * either end. Nothing moves on its own, and every card is in the page, so it
 * works the same without JavaScript.
 */
export default function Quotes() {
  const row = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = row.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const move = (d) => {
    const el = row.current;
    const card = el?.querySelector('.v4-review');
    if (!el || !card) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: d * (card.getBoundingClientRect().width + 16), behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="v4-reviews">
      <div className="v4-reviews-top">
        <div className="v4-rating">
          <p className="v4-rating-main">
            <Stars />
            <strong>{RATING.value}</strong>
            <span>{RATING.label}</span>
            <SampleTag show={RATING.sample} />
          </p>
          <p className="v4-rating-count">{RATING.count}</p>
        </div>
        <div className="v4-reviews-nav">
          <button type="button" className="v4-round" aria-label="Previous stories" disabled={edge.start} onClick={() => move(-1)}>
            <Chevron back />
          </button>
          <button type="button" className="v4-round" aria-label="More stories" disabled={edge.end} onClick={() => move(1)}>
            <Chevron />
          </button>
        </div>
      </div>
      <ul className="v4-review-row" ref={row} onScroll={update}>
        {TESTIMONIALS.map((t) => (
          <li key={t.name} className="v4-review">
            <figure>
              <blockquote className="v4-review-text">{t.quote}</blockquote>
              <figcaption className="v4-review-who">
                {/* Initials until a real photo (with consent) arrives: no stock faces next to names. */}
                <span className="v4-review-face" aria-hidden="true">
                  {initials(t.name)}
                </span>
                <span className="v4-review-id">
                  <strong>{t.name}</strong>
                  <span className="v4-review-meta">
                    <span>{t.level}</span>
                    <span>{t.city}</span>
                  </span>
                </span>
                <SampleTag show={t.sample} />
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
