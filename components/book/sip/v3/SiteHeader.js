import Logo from '../../Logo';
import BookButton from '../BookButton';
import WhatsAppLink from '../WhatsAppLink';
import { WhatsAppGlyph } from '../icons';
import { STICKY_LABEL, WHATSAPP_DISPLAY } from '@/lib/book/script';
import { NAV } from '@/lib/book/sip-extras.mjs';

/**
 * Sticky white header: logo (links home), in-page links on wide screens,
 * WhatsApp, and a small Book button from tablet width up (phones get the
 * floating Book button instead).
 */
export default function SiteHeader({ cfg }) {
  return (
    <header className="v3-header">
      <div className="v3-wrap v3-header-row">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- the home page is a separate root layout: a full load is intended */}
        <a href="/" className="v3-header-logo" aria-label="HIM LIFE SCHOOL">
          <Logo tone="light" priority className="block w-[96px] sm:w-[112px] [&_img]:w-full" />
        </a>
        <nav aria-label="On this page" className="v3-nav">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="v3-header-actions">
          <WhatsAppLink location="header" label={`WhatsApp ${WHATSAPP_DISPLAY}`} className="v3-header-wa">
            <WhatsAppGlyph size={22} />
          </WhatsAppLink>
          <BookButton calendlyUrl={cfg.calendlyUrl} location="header" className="v3-btn v3-btn-sm v3-header-book">
            {STICKY_LABEL}
          </BookButton>
        </div>
      </div>
    </header>
  );
}
