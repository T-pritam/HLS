import Logo from './Logo';
import { GlobeIcon, InstagramIcon, WhatsAppIcon } from './sip/icons';
import WhatsAppLink from './sip/WhatsAppLink';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WEBSITE_LABEL, WEBSITE_URL, WHATSAPP_FOOTER } from '@/lib/book/script';

/**
 * Logo, Instagram, website and WhatsApp. No menu, no blog, no main-site
 * navigation. One small Privacy link, because the page runs a Meta Pixel.
 */
export default function Footer({ cfg, wide = false }) {
  const year = new Date().getFullYear();
  const owner = cfg.legalEntityName || 'HIM LIFE SCHOOL';
  const link = 'inline-flex min-h-12 items-center gap-3 text-[16px] text-white no-underline hover:underline';

  return (
    <footer className={`bg-hls-navy text-hls-platinum ${wide ? 'border-t border-white/10' : ''}`}>
      {/* Extra bottom space so the sticky bar never covers the footer. */}
      {/* On /sip (wide), desktop gets one row: logo, links, small print. */}
      <div className={wide ? 'sip-wide pb-28 pt-12 lg:flex lg:items-center lg:gap-12 lg:py-9' : 'sip-col pb-28 pt-12'}>
        <Logo tone="light" className="block w-[120px] flex-none [&_img]:w-full" />
        <ul className={wide ? 'mt-6 space-y-1 lg:mt-0 lg:flex lg:flex-1 lg:gap-8 lg:space-y-0' : 'mt-6 space-y-1'}>
          <li>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className={link}>
              <InstagramIcon size={24} />
              <span>
                <span className="sr-only">Instagram </span>@{INSTAGRAM_HANDLE}
              </span>
            </a>
          </li>
          <li>
            <a href={WEBSITE_URL} className={link}>
              <GlobeIcon size={24} className="text-hls-platinum" />
              <span>
                <span className="sr-only">Website </span>
                {WEBSITE_LABEL}
              </span>
            </a>
          </li>
          <li>
            <WhatsAppLink location="footer" className={link}>
              <WhatsAppIcon size={24} />
              <span>
                <span className="sr-only">WhatsApp </span>
                {WHATSAPP_FOOTER}
              </span>
            </WhatsAppLink>
          </li>
        </ul>
        <p
          className={`mt-8 border-t border-white/10 pt-6 text-[13px] text-hls-mist ${wide ? 'lg:mt-0 lg:border-0 lg:pt-0' : ''}`}
        >
          © {year} {owner} ·{' '}
          <a href="/sip/privacy" className="-my-3.5 inline-block py-3.5 text-hls-mist underline">
            Privacy
          </a>
        </p>
      </div>
    </footer>
  );
}
