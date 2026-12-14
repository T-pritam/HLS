'use client';

import { useState } from 'react';
import { Photo } from './ui';
import { TICKS } from '@/lib/book/sip-extras.mjs';

// Sample student faces (placeholders until the client sends real photos).
const FACES = ['p-12', 'p-4', 'p-11', 'p-3', 'p-1'];

/**
 * S1's "You'll recognise some of these" as tappable cards in a two-column
 * grid, each with a student's face and its number. Tapping a card ticks it;
 * the meter underneath fills ("3 of 5 sound like you"). Visual only:
 * nothing is stored or sent.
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
      <ul className="v4-cards">
        {items.map((t, i) => {
          const on = ticked.has(i);
          return (
            <li key={t} data-reveal>
              <button type="button" aria-pressed={on} onClick={() => toggle(i)} className="v4-card">
                <span className="v4-card-face" aria-hidden="true">
                  <Photo name={FACES[i % FACES.length]} kind="portrait" sizes="64px" />
                  <span className="v4-card-n">{String(i + 1).padStart(2, '0')}</span>
                </span>
                <span className="v4-card-text">{t}</span>
                <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" className="v4-check-box">
                  <circle cx="15" cy="15" r="13" />
                  <path d="M9 15.5l4 4 8.5-9" pathLength="1" />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="v4-check-foot">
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
    </div>
  );
}
