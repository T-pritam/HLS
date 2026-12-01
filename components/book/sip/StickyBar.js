'use client';

import { useEffect, useState } from 'react';
import BookButton from './BookButton';
import WhatsAppLink from './WhatsAppLink';
import { WhatsAppGlyph } from './icons';
import { STICKY_LABEL, WHATSAPP_DISPLAY } from '@/lib/book/script';

/**
 * Bottom bar: appears once the hero's button has scrolled up out of view, and
 * goes away once the final call to action (S7) reaches the screen.
 */
export default function StickyBar({ calendlyUrl, heroCtaId = 'hero-cta', finalCtaId = 'final-cta' }) {
  const [show, setShow] = useState(false);

  // Worked out from positions on every scroll (once per frame), so a jump
  // straight to the bottom is handled too.
  useEffect(() => {
    const hero = document.getElementById(heroCtaId);
    const final = document.getElementById(finalCtaId);
    if (!hero || !final) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const pastHero = hero.getBoundingClientRect().bottom < 0;
      // The final CTA is on screen, or already scrolled past (only the footer is left).
      const reachedEnd = final.getBoundingClientRect().top < window.innerHeight;
      setShow(pastHero && !reachedEnd);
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
    <div
      className={`sip-sticky fixed inset-x-0 bottom-0 z-40 border-t border-hls-line bg-white/95 pt-2.5 backdrop-blur transition-transform duration-200 ${
        show ? 'translate-y-0' : 'pointer-events-none invisible translate-y-full'
      }`}
      aria-hidden={!show}
      data-sticky={show ? 'shown' : 'hidden'}
    >
      <div className="mx-auto flex w-full max-w-[680px] items-center gap-2.5 px-[max(16px,env(safe-area-inset-left))]">
        <BookButton calendlyUrl={calendlyUrl} location="sticky" className="btn-primary min-w-0 flex-1 !px-4" tabIndex={tab}>
          {STICKY_LABEL}
        </BookButton>
        <WhatsAppLink
          location="sticky"
          label={`WhatsApp ${WHATSAPP_DISPLAY}`}
          tabIndex={tab}
          className="btn-whatsapp !min-h-[52px] !w-[52px] flex-none !p-0"
        >
          <WhatsAppGlyph size={26} />
        </WhatsAppLink>
      </div>
    </div>
  );
}
