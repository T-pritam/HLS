'use client';

import { useEffect, useRef } from 'react';

const SCENES = {
  marks: () => import('./marks-scene'),
  loop: () => import('./loop-scene'),
};

function webgl() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Holds a three.js hero scene. The server renders the static fallback (the
 * children); once the scene module has loaded and drawn its first frame, the
 * root gets `is-live` and CSS swaps the fallback for the canvas and its
 * labels. No WebGL or reduced motion: the fallback stays.
 */
export default function Stage({ kind, className = '', children }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || !webgl()) return undefined;
    let api;
    let dead = false;
    SCENES[kind]()
      .then(({ mount }) => {
        if (dead) return;
        api = mount(el, { onReady: () => el.classList.add('is-live') });
      })
      .catch(() => {});
    return () => {
      dead = true;
      api?.destroy();
      el.classList.remove('is-live');
    };
  }, [kind]);

  return (
    <div ref={root} className={`cx-stage ${className}`}>
      {children}
    </div>
  );
}
