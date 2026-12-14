'use client';

import { useEffect, useState } from 'react';
import Logo from '../../Logo';
import BookButton from '../BookButton';
import WhatsAppLink from '../WhatsAppLink';
import { WhatsAppGlyph } from '../icons';
import { STICKY_LABEL, WHATSAPP_DISPLAY } from '@/lib/book/script';
import { NAV } from '@/lib/book/sip-extras.mjs';

/**
 * Sticky header. Clear over the navy hero (light logo and links), solid white
 * once the page scrolls. Logo links home; in-page links on wide screens;
 * WhatsApp; a small Book button from tablet width up (phones get the dock).
 */
export default function SiteHeader({ cfg }) {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setSolid(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={`v4-header ${solid ? 'is-solid' : ''}`}>
      <div className="v4-wrap v4-header-row">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- the home page is a separate root layout: a full load is intended */}
        <a href="/" className="v4-header-logo" aria-label="HIM LIFE SCHOOL">
          <Logo tone="dark" priority className="v4-logo-dark block w-[96px] sm:w-[112px] [&_img]:w-full" />
          <Logo tone="light" className="v4-logo-light block w-[96px] sm:w-[112px] [&_img]:w-full" />
        </a>
        <nav aria-label="On this page" className="v4-nav">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="v4-header-actions">
          <WhatsAppLink location="header" label={`WhatsApp ${WHATSAPP_DISPLAY}`} className="v4-header-wa">
            <WhatsAppGlyph size={22} />
          </WhatsAppLink>
          <BookButton calendlyUrl={cfg.calendlyUrl} location="header" className="v4-btn v4-btn-sm v4-header-book">
            {STICKY_LABEL}
          </BookButton>
        </div>
      </div>
    </header>
  );
}
