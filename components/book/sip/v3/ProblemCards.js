'use client';

import { useState } from 'react';
import { Photo } from './ui';
import { TICKS } from '@/lib/book/sip-extras.mjs';

const FACES = ['p-12', 'p-4', 'p-9', 'p-7', 'p-5'];

/**
 * S1's "You'll recognise some of these" as floating cards with faces, set
 * zig-zag on wider screens. Tapping a card ticks it ("that's me"); a counter
 * appears once one is ticked. Visual only: nothing is stored or sent.
 */
export default function ProblemCards({ items }) {
  const [ticked, setTicked] = useState(() => new Set());
  const toggle = (i) =>
    setTicked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <>
      <ul className="v3-problems" data-reveal-group>
        {items.map((t, i) => {
          const on = ticked.has(i);
          return (
            <li key={t} className="v3-problem-slot" data-reveal>
              <button type="button" aria-pressed={on} onClick={() => toggle(i)} className="v3-problem">
                <span className="v3-problem-face" aria-hidden="true">
                  <Photo name={FACES[i % FACES.length]} kind="portrait" sizes="64px" />
                </span>
                <span className="v3-problem-text">{t}</span>
                <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" className="v3-problem-tick">
                  <circle cx="14" cy="14" r="12" />
                  <path d="M8.5 14.5l3.8 3.8 7.4-8.3" />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>
      <p className={`v3-tickcount ${ticked.size ? 'is-on' : ''}`} aria-live="polite">
        {ticked.size > 0 && (
          <>
            <strong>{ticked.size}</strong> {TICKS.suffix}
          </>
        )}
      </p>
    </>
  );
}
