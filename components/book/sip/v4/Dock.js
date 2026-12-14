'use client';

import { useEffect, useState } from 'react';
import BookButton from '../BookButton';
import WhatsAppLink from '../WhatsAppLink';
import { WhatsAppGlyph } from '../icons';
import { HERO, STICKY_LABEL, WHATSAPP_DISPLAY } from '@/lib/book/script';

/**
 * Phones only (the header carries Book from 640px up): one centred dock with
 * the offer, Book and WhatsApp. It appears once the hero's button has
 * scrolled away and leaves when the closing section's button is on screen.
 * It also steps aside while a section's own Book button is on screen.
 */
export default function Dock({ calendlyUrl, heroCtaId = 'hero-cta', finalCtaId = 'final-cta' }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroCtaId);
    const final = document.getElementById(finalCtaId);
    if (!hero || !final) return undefined;
    const inline = [...document.querySelectorAll('main [data-cta]')];
    let frame = 0;
    const update = () => {
      frame = 0;
      const pastHero = hero.getBoundingClientRect().bottom < 0;
      const reachedEnd = final.getBoundingClientRect().top < window.innerHeight;
      const inlineOnScreen = inline.some((el) => {
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight;
      });
      setShow(pastHero && !reachedEnd && !inlineOnScreen);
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
    <div className={`v4-dock ${show ? 'is-shown' : ''}`} aria-hidden={!show} data-sticky={show ? 'shown' : 'hidden'}>
      <div className="v4-dock-inner">
        <p className="v4-dock-note">{HERO.offerNote}</p>
        <BookButton calendlyUrl={calendlyUrl} location="sticky" className="v4-btn v4-dock-book" tabIndex={tab}>
          {STICKY_LABEL}
        </BookButton>
        <WhatsAppLink location="sticky" label={`WhatsApp ${WHATSAPP_DISPLAY}`} tabIndex={tab} className="v4-dock-wa">
          <WhatsAppGlyph size={24} />
        </WhatsAppLink>
      </div>
    </div>
  );
}
