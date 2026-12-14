'use client';

import { useState } from 'react';
import { TICKS } from '@/lib/book/sip-extras.mjs';

/**
 * S1's "You'll recognise some of these" as a list of lines the reader taps.
 * A tick draws in on each tapped line and the count below says how many fit
 * ("3 of 5 sound like you"). Visual only: nothing is stored or sent.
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
    <div className="v4-check">
      <ul className="v4-ticks">
        {items.map((t, i) => (
          <li key={t}>
            <button type="button" aria-pressed={ticked.has(i)} onClick={() => toggle(i)} className="v4-tick">
              <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" className="v4-tick-box">
                <rect x="1" y="1" width="24" height="24" rx="6" />
                <path d="M7 13.5l4 4 8-9" pathLength="1" />
              </svg>
              <span>{t}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="v4-check-count" aria-live="polite">
        {ticked.size > 0 && (
          <>
            <strong>{ticked.size}</strong> {TICKS.suffix}
          </>
        )}
      </p>
    </div>
  );
}
