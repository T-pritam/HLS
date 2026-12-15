'use client';

import { useEffect } from 'react';

/**
 * GSAP scroll motion for the concept pages, wired by data attributes so the
 * sections stay server-rendered. Every hook only animates FROM a hidden
 * state, so without JavaScript (or with reduced motion) everything is simply
 * there. No pinning: pinned sections jump inside the Instagram browser.
 *
 *   data-m="draw"     red-pen strokes (path with pathLength="1") draw in
 *   data-m="rise"     a block comes up once (used sparingly)
 *   data-m="fill"     a bar fills with the scroll (EMT steps)
 *   data-m="split"    the two-places dots travel and pile up with the scroll
 *   data-m="team"     the team assembles around the student
 *   data-m="attempts" twelve attempts cross out one by one, the 13th clears
 *   data-m="choice"   the "same way" card fades as the other one comes forward
 */
export default function Motion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let ctx;
    let dead = false;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const all = (sel) => gsap.utils.toArray(sel);
      ctx = gsap.context(() => {
        all('[data-m="draw"]').forEach((el) =>
          gsap.fromTo(
            el,
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut', delay: Number(el.dataset.delay || 0), scrollTrigger: { trigger: el, start: 'top 82%' } },
          ),
        );

        all('[data-m="rise"]').forEach((el) =>
          gsap.from(el, { y: 40, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }),
        );

        all('[data-m="fill"]').forEach((el) => {
          const steps = el.querySelectorAll('[data-step]');
          el.dataset.armed = ''; // CSS dims steps that aren't reached yet, only once JS runs
          gsap.fromTo(
            el,
            { '--p': 0 },
            {
              '--p': 1,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top 80%',
                end: 'bottom 45%',
                scrub: 0.6,
                onUpdate: (st) => steps.forEach((s, i) => s.classList.toggle('is-on', st.progress >= i / (steps.length - 1) - 0.02)),
              },
            },
          );
        });

        all('[data-m="split"]').forEach((el) => {
          const dots = el.querySelectorAll('[data-dot]');
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 55%', scrub: 0.8 } });
          dots.forEach((d, i) => {
            tl.fromTo(
              d,
              { attr: { cx: 300, cy: 14 }, autoAlpha: 0 },
              { keyframes: [{ attr: { cx: 300, cy: 70 }, autoAlpha: 1, duration: 0.4 }, { attr: { cx: d.dataset.x, cy: d.dataset.y }, duration: 0.6 }], ease: 'power1.inOut' },
              i * 0.12,
            );
          });
          tl.fromTo(el.querySelectorAll('[data-tag]'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, stagger: 0.2, duration: 0.4 });
        });

        all('[data-m="team"]').forEach((el) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 75%' } });
          tl.from(el.querySelector('[data-hub]'), { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' })
            .fromTo(el.querySelectorAll('[data-spoke]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, stagger: 0.05, ease: 'power2.out' }, '-=0.1')
            .from(
              el.querySelectorAll('[data-member]'),
              // Members sit at translate(x, y) round the hub at 0,0: they start on the hub.
              { x: 0, y: 0, scale: 0.2, autoAlpha: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out' },
              '<0.1',
            )
            .from(el.querySelectorAll('[data-legend] li'), { autoAlpha: 0, y: 14, stagger: 0.08, duration: 0.4 }, '-=0.3');
        });

        all('[data-m="attempts"]').forEach((el) => {
          const crosses = el.querySelectorAll('[data-x]');
          const last = el.querySelector('[data-win]');
          const num = el.querySelector('[data-n]');
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              end: 'bottom 50%',
              scrub: 0.6,
              onUpdate: (st) => {
                if (num) num.textContent = String(Math.max(1, Math.min(13, Math.round(st.progress * 13))));
              },
            },
          });
          tl.fromTo(crosses, { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.1, duration: 0.2, ease: 'none' }).fromTo(
            last,
            { scale: 0.4, autoAlpha: 0 },
            { scale: 1, autoAlpha: 1, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2.5)' },
          );
        });

        all('[data-m="choice"]').forEach((el) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 75%', end: 'top 30%', scrub: 0.6 } });
          tl.to(el.querySelector('[data-same]'), { autoAlpha: 0.45, scale: 0.97, ease: 'none' }, 0).fromTo(
            el.querySelector('[data-new]'),
            { y: 24 },
            { y: 0, ease: 'none' },
            0,
          );
        });
      });
      // Fonts and the 3D hero change heights after load.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    return () => {
      dead = true;
      ctx?.revert();
    };
  }, []);
  return null;
}
