'use client';

import { useEffect, useRef } from 'react';
import { GRAPHICS, LAYOUT } from '@/lib/book/script';

/**
 * EMT method as four numbered steps (a real sequence): mistake, why it
 * happened, whether it came back, and "We stop when it stops." The line
 * between them fills as the visitor scrolls past and each step lights up as
 * the fill reaches it: the motion explains the order. Vertical on phones.
 *
 * Without JavaScript, or with reduced motion, every step shows lit.
 */
export default function Stepper() {
  const ref = useRef(null);
  const steps = [...GRAPHICS.logCols, GRAPHICS.logEnd];

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const items = [...el.querySelectorAll('[data-step]')];
    const last = Math.max(1, items.length - 1);
    let frame = 0;
    const paint = () => {
      frame = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      // 0 when the top reaches 80% of the screen, 1 when the bottom reaches 50%.
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (vh * 0.3 + r.height)));
      el.style.setProperty('--fill', p.toFixed(3));
      items.forEach((s, i) => s.classList.toggle('is-lit', p >= i / last - 0.02));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="v4-steps" data-fill ref={ref}>
      <p className="v4-steps-title">{LAYOUT.emtLabel}</p>
      <div className="v4-steps-track" aria-hidden="true">
        <span className="v4-steps-line" />
      </div>
      <ol>
        {steps.map((t, i) => (
          <li key={t} className={i === steps.length - 1 ? 'v4-step v4-step-end' : 'v4-step'} data-step={i}>
            <span className="v4-step-dot" aria-hidden="true">
              {i + 1}
            </span>
            <span className="v4-step-label">{t}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
