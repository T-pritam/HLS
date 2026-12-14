'use client';

import { useState } from 'react';
import { TICKS } from '@/lib/book/sip-extras.mjs';

/**
 * S1's "You'll recognise some of these" as a numbered checklist. Tapping a
 * line draws a tick and fills the meter underneath ("3 of 5 sound like
 * you"). Visual only: nothing is stored or sent.
 */
export default function Checklist({ items }) {
  const [ticked, setTicked] = useState(() => new Set());
  const toggle = (i) =>
    setTicked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="v4-check" data-reveal>
      <ul>
        {items.map((t, i) => {
          const on = ticked.has(i);
          return (
            <li key={t}>
              <button type="button" aria-pressed={on} onClick={() => toggle(i)} className="v4-check-row">
                <span className="v4-check-n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="v4-check-text">{t}</span>
                <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" className="v4-check-box">
                  <rect x="2" y="2" width="26" height="26" rx="8" />
                  <path d="M8.5 15.5l4.2 4.2 8.8-9.4" pathLength="1" />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="v4-check-meter" aria-hidden="true">
        <span style={{ transform: `scaleX(${ticked.size / items.length})` }} />
      </div>
      <p className={`v4-check-count ${ticked.size ? 'is-on' : ''}`} aria-live="polite">
        {ticked.size > 0 && (
          <>
            <strong>{ticked.size}</strong> {TICKS.suffix}
          </>
        )}
      </p>
    </div>
  );
}
