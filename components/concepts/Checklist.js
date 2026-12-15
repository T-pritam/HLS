'use client';

import { useState } from 'react';

/**
 * "You'll recognise some of these": tap the lines that fit. The bars and the
 * count show how many do. Nothing is stored or sent.
 */
export default function Checklist({ items, suffix }) {
  const [on, setOn] = useState(() => items.map(() => false));
  const count = on.filter(Boolean).length;
  const flip = (i) => setOn((prev) => prev.map((v, j) => (j === i ? !v : v)));

  return (
    <div className="cx-check">
      <ul className="cx-check-list">
        {items.map((t, i) => (
          <li key={t}>
            <button type="button" aria-pressed={on[i]} onClick={() => flip(i)} className="cx-check-line">
              <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" className="cx-check-box">
                <rect x="1" y="1" width="24" height="24" rx="7" />
                <path d="M7 13.5l4 4 8-9" pathLength="1" />
              </svg>
              <span>{t}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="cx-check-meter">
        <span className="cx-bars" aria-hidden="true">
          {items.map((t, i) => (
            <span key={t} className={i < count ? 'is-on' : ''} />
          ))}
        </span>
        <p aria-live="polite">
          <strong>{count}</strong> {suffix}
        </p>
      </div>
    </div>
  );
}
