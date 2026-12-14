'use client';

import { useEffect } from 'react';

/**
 * Scroll motion for /sip. Native scroll only (no Lenis, no pinning, no
 * scroll-jacking: those misbehave in the Instagram and Facebook in-app
 * browsers).
 *
 * - GSAP is fetched after the page is idle, never in the critical path.
 * - Every infographic is server-rendered in its final state. GSAP only takes
 *   it back to its start and builds it once, when it scrolls into view.
 *   Anything already on screen when GSAP arrives is left alone (no flash).
 * - Reduced motion: nothing loads, nothing moves.
 *
 * Markup hooks (components/book/sip/graphics.js):
 *   data-anim="draw stagger ring stamp bar"  on the container
 *   data-draw   SVG paths that draw on      data-item  children that rise in
 *   data-fade   children that only fade in (they are placed with CSS transforms)
 *   data-loop   the loop: its dot follows the scroll   data-parallax  drifts on scroll
 *   data-ring   a progress ring             data-stamp the stamp that lands
 *   data-count  a number that counts up     data-bar   a bar that grows
 *   data-spin   keeps turning while on screen (CSS, class .is-running)
 *   data-reveal   rises and fades in when it scrolls into view
 *   data-countup  a number that counts up from 0 (data-decimals)
 *   data-scrub    its words (.v4-w) light up one by one with the scroll
 *   data-fill     a step line that fills with the scroll (--fill, .is-lit steps)
 *   data-parallax-img  the photo inside drifts against its frame
 *   data-strike   the strike-through draws across (--strike)
 */
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    // The loop's dot turns only while it is on screen.
    const spinners = document.querySelectorAll('[data-spin]');
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.classList.toggle('is-running', e.isIntersecting);
    });
    spinners.forEach((el) => io.observe(el));

    let cancelled = false;
    let ctx;
    let stopReveal;
    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        document.querySelectorAll('[data-anim]').forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
          build(gsap, el);
        });
        document.querySelectorAll('[data-loop]').forEach((el) => loop(gsap, el));
        stopReveal = reveal(gsap, ScrollTrigger);
        document.querySelectorAll('[data-scrub]').forEach((el) => scrubWords(gsap, el));
        document.querySelectorAll('[data-fill]').forEach((el) => fillSteps(gsap, el));
        document.querySelectorAll('[data-parallax-img]').forEach((el) => driftImage(gsap, el));
        document.querySelectorAll('[data-strike]').forEach((el) => strike(gsap, el));
        // Numbers already on screen keep their value (no flash to 0).
        document.querySelectorAll('[data-countup]').forEach((el) => below(el) && countUp(gsap, el));
        document.querySelectorAll('[data-parallax]').forEach((el) => {
          gsap.to(el, {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top top+=80', end: 'bottom top', scrub: 0.6 },
          });
        });
      });
    };

    const idle = window.requestIdleCallback ?? ((cb) => window.setTimeout(cb, 600));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const handle = idle(start, { timeout: 2500 });

    return () => {
      cancelled = true;
      cancelIdle(handle);
      io.disconnect();
      stopReveal?.();
      ctx?.revert();
    };
  }, []);

  return null;
}

const below = (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

/**
 * Sections and cards rise in, in small batches, as they reach the screen.
 * Opacity only (not visibility), so screen readers and the Tab key still
 * reach everything below the fold; the transform is removed afterwards so
 * CSS transforms (hover nudges) work again. Returns a function that removes
 * its focus listener.
 */
function reveal(gsap, ScrollTrigger) {
  const els = [...document.querySelectorAll('[data-reveal]')].filter(below);
  if (!els.length) return undefined;
  gsap.set(els, { opacity: 0, y: 28 });
  // Tabbing onto something not yet revealed shows it at once.
  const show = (e) => {
    const el = e.target.closest('[data-reveal]');
    if (el && els.includes(el)) gsap.to(el, { opacity: 1, y: 0, duration: 0.3, clearProps: 'transform,opacity', overwrite: true });
  };
  document.addEventListener('focusin', show);
  const stop = () => document.removeEventListener('focusin', show);
  ScrollTrigger.batch(els, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, overwrite: true, clearProps: 'transform,opacity' }),
  });
  return stop;
}

/** The quote's words go from dim to full as it travels up the screen. */
function scrubWords(gsap, el) {
  const words = el.querySelectorAll('.v4-w');
  if (!words.length || !below(el)) return;
  gsap.fromTo(
    words,
    { opacity: 0.16 },
    {
      opacity: 1,
      ease: 'none',
      stagger: 0.12,
      scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 40%', scrub: 0.4 },
    },
  );
}

/** The step line fills as the steps pass; each step lights up when the fill reaches it. */
function fillSteps(gsap, el) {
  const steps = [...el.querySelectorAll('[data-step]')];
  const last = Math.max(1, steps.length - 1);
  const state = { p: 0 };
  const paint = () => {
    el.style.setProperty('--fill', state.p.toFixed(3));
    steps.forEach((s, i) => s.classList.toggle('is-lit', state.p >= i / last - 0.02));
  };
  if (!below(el)) {
    state.p = 1;
    paint();
    return;
  }
  paint();
  gsap.to(state, {
    p: 1,
    ease: 'none',
    onUpdate: paint,
    scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: 0.5 },
  });
}

/** The photo moves a little slower than its frame. */
function driftImage(gsap, el) {
  const img = el.querySelector('img');
  if (!img) return;
  gsap.fromTo(
    img,
    { yPercent: -6 },
    { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
  );
}

/** Draws the strike-through across the old price, once. */
function strike(gsap, el) {
  if (!below(el)) return;
  gsap.fromTo(
    el,
    { '--strike': 0 },
    { '--strike': 1, duration: 0.8, ease: 'power2.inOut', delay: 0.35, scrollTrigger: { trigger: el, start: 'top 80%', once: true } },
  );
}

/** Counts a number up from 0 once, when it comes into view. Keeps Indian digit grouping. */
function countUp(gsap, el) {
  const to = Number(el.dataset.countup) || 0;
  const decimals = Number(el.dataset.decimals) || 0;
  const show = (v) => {
    el.textContent = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString('en-IN');
  };
  const state = { v: 0 };
  show(0);
  gsap.to(state, {
    v: to,
    duration: 1.6,
    ease: 'power2.out',
    onUpdate: () => show(state.v),
    scrollTrigger: { trigger: el, start: 'top 92%', once: true },
  });
}

/**
 * The loop, tied to the scroll: from the moment it enters to the moment it
 * leaves, the dot goes round twice, and the step it is passing lights up.
 */
function loop(gsap, el) {
  const dot = el.querySelector('[data-loop-dot]');
  const nodes = [...el.querySelectorAll('[data-node]')];
  if (!dot) return;
  gsap.to(dot, {
    rotation: 720,
    svgOrigin: '150 150',
    ease: 'none',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      end: 'bottom 15%',
      scrub: 0.5,
      onUpdate: (self) => {
        const angle = (self.progress * 720) % 360;
        for (const n of nodes) {
          const d = Math.abs(((angle - Number(n.dataset.node) + 540) % 360) - 180);
          n.classList.toggle('is-lit', d < 28);
        }
      },
    },
  });
}

/** One timeline per container, played once when its top reaches 82% of the screen. */
function build(gsap, el) {
  const kinds = new Set(el.dataset.anim.split(/\s+/));
  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: { trigger: el, start: 'top 82%', once: true },
  });

  if (kinds.has('stagger')) {
    const items = el.querySelectorAll('[data-item]');
    if (items.length) tl.from(items, { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.09 }, 0);
    // Elements positioned with CSS transforms only fade, so their placement is untouched.
    const fades = el.querySelectorAll('[data-fade]');
    if (fades.length) tl.from(fades, { autoAlpha: 0, duration: 0.5, stagger: 0.12 }, 0.3);
  }

  if (kinds.has('draw')) {
    const paths = el.querySelectorAll('[data-draw]');
    paths.forEach((p) => {
      const len = typeof p.getTotalLength === 'function' ? p.getTotalLength() : 0;
      if (!len) return;
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });
    if (paths.length) tl.to(paths, { strokeDashoffset: 0, duration: 1.1, stagger: 0.03, ease: 'power2.inOut' }, 0.15);
    // Leave the paths as drawn (solid), so a resize never shows a dash pattern.
    tl.add(() => gsap.set(paths, { clearProps: 'strokeDasharray,strokeDashoffset' }));
  }

  if (kinds.has('ring')) {
    el.querySelectorAll('[data-ring]').forEach((ring) => {
      const full = parseFloat(getComputedStyle(ring).getPropertyValue('--ring-full')) || 0;
      if (full) tl.from(ring, { strokeDashoffset: full, duration: 1.4, ease: 'power2.out' }, 0.1);
    });
    el.querySelectorAll('[data-count]').forEach((n) => {
      const to = Number(n.dataset.count) || 0;
      const state = { v: 0 };
      tl.to(state, {
        v: to,
        duration: 1.4,
        ease: 'power2.out',
        onUpdate: () => {
          n.textContent = String(Math.round(state.v));
        },
      }, 0.1);
    });
  }

  if (kinds.has('stamp')) {
    const stamp = el.querySelector('[data-stamp]');
    if (stamp) tl.from(stamp, { scale: 1.3, autoAlpha: 0, rotate: -24, duration: 0.45, ease: 'back.out(2)' }, '>-0.1');
  }

  if (kinds.has('bar')) {
    const bars = el.querySelectorAll('[data-bar]');
    if (bars.length) tl.from(bars, { scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'power2.inOut' }, 0);
  }
}
