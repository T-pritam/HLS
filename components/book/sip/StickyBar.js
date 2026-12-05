'use client';

import { useEffect, useRef, useState } from 'react';
import BookButton from './BookButton';
import WhatsAppLink from './WhatsAppLink';
import { WhatsAppGlyph } from './icons';
import { HERO, STICKY_LABEL, WHATSAPP_DISPLAY } from '@/lib/book/script';

/**
 * Bottom bar: appears once the hero's button has scrolled up out of view, and
 * goes away once the final call to action (S7) reaches the screen. It also
 * steps aside while any section's own Book button is on screen, so there is
 * never the same button twice on one screen. The line along its top shows how
 * far through the page you are.
 */
export default function StickyBar({ calendlyUrl, heroCtaId = 'hero-cta', finalCtaId = 'final-cta' }) {
  const [show, setShow] = useState(false);
  const dock = useRef(null);

  // Worked out from positions on every scroll (once per frame), so a jump
  // straight to the bottom is handled too.
  useEffect(() => {
    const hero = document.getElementById(heroCtaId);
    const final = document.getElementById(finalCtaId);
    if (!hero || !final) return;
    const inline = [...document.querySelectorAll('main [data-cta]')];
    let frame = 0;
    const update = () => {
      frame = 0;
      const pastHero = hero.getBoundingClientRect().bottom < 0;
      // The final CTA is on screen, or already scrolled past (only the footer is left).
      const reachedEnd = final.getBoundingClientRect().top < window.innerHeight;
      const inlineOnScreen = inline.some((el) => {
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight;
      });
      setShow(pastHero && !reachedEnd && !inlineOnScreen);
      // Reading progress, written straight to a CSS variable (no re-render).
      const max = document.documentElement.scrollHeight - window.innerHeight;
      dock.current?.style.setProperty('--sip-read', String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [heroCtaId, finalCtaId]);

  const tab = show ? 0 : -1;
  return (
    <div className={`sip-sticky ${show ? 'is-shown' : ''}`} aria-hidden={!show} data-sticky={show ? 'shown' : 'hidden'}>
      <div ref={dock} className="sip-dock">
        <span className="sip-dock-progress" aria-hidden="true">
          <span />
        </span>
        <p className="sip-dock-note">{HERO.offerNote}</p>
        <BookButton calendlyUrl={calendlyUrl} location="sticky" className="btn-primary sip-dock-book" tabIndex={tab}>
          {STICKY_LABEL}
        </BookButton>
        <WhatsAppLink location="sticky" label={`WhatsApp ${WHATSAPP_DISPLAY}`} tabIndex={tab} className="btn-whatsapp sip-dock-wa">
          <WhatsAppGlyph size={26} />
        </WhatsAppLink>
      </div>
    </div>
  );
}
