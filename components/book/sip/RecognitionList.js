'use client';

import { useState } from 'react';

/**
 * S1's five lines as strips of answer-sheet paper. Tapping one ticks it, so
 * each reads as "that's me". Visual only: nothing is stored or sent.
 */
export default function RecognitionList({ items }) {
  const [ticked, setTicked] = useState(() => new Set());
  const toggle = (i) =>
    setTicked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <ul className="sip-recognise">
      {items.map((t, i) => {
        const on = ticked.has(i);
        return (
          <li key={t}>
            <button type="button" aria-pressed={on} onClick={() => toggle(i)} className="sip-recognise-item">
              <span className="sip-recognise-text">{t}</span>
              <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" className="sip-recognise-tick">
                <circle cx="14" cy="14" r="12" />
                <path d="M8.5 14.5l3.8 3.8 7.4-8.3" pathLength="1" />
              </svg>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
