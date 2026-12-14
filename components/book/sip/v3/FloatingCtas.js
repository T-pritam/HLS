'use client';

import { useEffect, useState } from 'react';
import BookButton from '../BookButton';
import WhatsAppLink from '../WhatsAppLink';
import { WhatsAppGlyph } from '../icons';
import { STICKY_LABEL, WHATSAPP_DISPLAY } from '@/lib/book/script';

/**
 * Floating buttons, bottom left (Book) and bottom right (WhatsApp). They
 * appear once the hero's button has scrolled out of view and go away when
 * the final panel (S7) reaches the screen. The Book pill also steps aside
 * while a section's own Book button is on screen, so the same button never
 * shows twice. On wide screens the header carries Book, so only WhatsApp floats.
 */
export default function FloatingCtas({ calendlyUrl, heroCtaId = 'hero-cta', finalCtaId = 'final-cta' }) {
  const [show, setShow] = useState(false);
  const [bookShow, setBookShow] = useState(false);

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
      setShow(pastHero && !reachedEnd);
      setBookShow(pastHero && !reachedEnd && !inlineOnScreen);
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

  return (
    <div className="v3-float" data-sticky={show ? 'shown' : 'hidden'}>
      <div className={`v3-float-book ${bookShow ? 'is-shown' : ''}`} aria-hidden={!bookShow}>
        <BookButton calendlyUrl={calendlyUrl} location="sticky" className="v3-btn v3-float-btn" tabIndex={bookShow ? 0 : -1}>
          {STICKY_LABEL}
        </BookButton>
      </div>
      <div className={`v3-float-wa ${show ? 'is-shown' : ''}`} aria-hidden={!show}>
        <WhatsAppLink location="sticky" label={`WhatsApp ${WHATSAPP_DISPLAY}`} tabIndex={show ? 0 : -1} className="v3-float-wabtn">
          <WhatsAppGlyph size={26} />
        </WhatsAppLink>
      </div>
    </div>
  );
}
