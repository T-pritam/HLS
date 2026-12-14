import Script from 'next/script';
import { Fraunces, Hanken_Grotesk, Plus_Jakarta_Sans } from 'next/font/google';
import './book.css';
import { SITE_URL, SITE_NAME, robotsMeta, verification } from '@/lib/seo';
import { getPublicConfig } from '@/lib/book/config';
import { HERO } from '@/lib/book/script';

// Two families, declared again so /sip shares nothing with the teaser's root
// layout (no preloader, cursor, smooth scroll or GSAP). Both swap: the hero
// renders in the fallback face first and never waits for a font file.
const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400'],
  // Italic: the /sip stat numbers.
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
});

// /sip: the page's one family (DESIGN.md §4): 400 body, 600 labels, 800 headings.
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
  display: 'swap',
});

// Title and description are script lines, so link previews match the page.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${HERO.h1Alt} · HIM LIFE SCHOOL`,
    template: '%s · HIM LIFE SCHOOL',
  },
  description: `${HERO.h1} ${HERO.sub}`,
  // Open to search engines unless NEXT_PUBLIC_NOINDEX="true".
  robots: robotsMeta,
  verification,
  openGraph: {
    title: HERO.h1Alt,
    description: `${HERO.h1} ${HERO.sub}`,
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_IN',
    images: [{ url: '/book/og.png', width: 1200, height: 630, alt: 'HIM LIFE SCHOOL' }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = {
  themeColor: '#ffffff',
  // Light by design: keeps Android's forced dark mode from turning the page black.
  colorScheme: 'only light',
  // Edge to edge on notched iPhones; the columns keep content inside the safe
  // area and the sticky bar clears the home bar.
  viewportFit: 'cover',
  width: 'device-width',
  initialScale: 1,
};

/** Meta Pixel base code, only when NEXT_PUBLIC_META_PIXEL_ID is set. Loads after the page is interactive. */
function MetaPixel({ id }) {
  if (!id) return null;
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${id}');fbq('track','PageView');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element -- Meta's no-JavaScript fallback */}
        <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${id}&ev=PageView&noscript=1`} />
      </noscript>
    </>
  );
}

export default function BookLayout({ children }) {
  const { metaPixelId } = getPublicConfig();
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${hanken.variable} ${jakarta.variable}`}>
      <body className="book-body">
        {children}
        <MetaPixel id={metaPixelId} />
      </body>
    </html>
  );
}
