'use client';

import { useEffect } from 'react';

/**
 * Pointer effects for the hero, desktop only (a fine pointer that can hover):
 * a soft spotlight follows the cursor and the photo layers drift by their
 * --depth. Writes two CSS variables (--mx, --my, from -1 to 1) on the hero,
 * eased each frame. Nothing runs on touch screens or with reduced motion.
 */
export default function HeroFx() {
  useEffect(() => {
    const hero = document.querySelector('[data-hero]');
    if (!hero) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      hero.style.setProperty('--mx', x.toFixed(4));
      hero.style.setProperty('--my', y.toFixed(4));
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      hero.style.setProperty('--sx', `${e.clientX - r.left}px`);
      hero.style.setProperty('--sy', `${e.clientY - r.top}px`);
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
