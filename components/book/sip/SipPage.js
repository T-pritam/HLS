import Header from '../Header';
import Footer from '../Footer';
import Todo from '../Todo';
import BookButton from './BookButton';
import BookingListener from './BookingListener';
import StickyBar from './StickyBar';
import VideoFacade from './VideoFacade';
import WhatsAppLink from './WhatsAppLink';
import { CheckIcon, ExternalIcon, WhatsAppGlyph, WhatsAppIcon } from './icons';
import {
  CTA_LABEL,
  HERO,
  LAYOUT,
  S1,
  S2,
  S3,
  S4,
  S5,
  S6,
  S7,
  SIGN_OFF,
  WHATSAPP_DISPLAY,
  withN,
} from '@/lib/book/script';

/**
 * /sip: the sales script as a single-column letter. Copy comes from
 * lib/book/script.js (locked); this file owns layout only. One conversion
 * (book the call, Calendly popup) and one secondary action (WhatsApp).
 */

function Section({ id, title, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`sip-section ${className}`}>
      <div className="sip-col">
        <h2 id={`${id}-title`} className="sip-h2">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function P({ children, className = '' }) {
  return <p className={`sip-p ${className}`}>{children}</p>;
}

function Cta({ cfg, location, className = 'mt-8' }) {
  return (
    <div className={className}>
      <BookButton calendlyUrl={cfg.calendlyUrl} location={location} className="btn-primary sip-cta">
        {CTA_LABEL}
      </BookButton>
    </div>
  );
}

function PullQuote({ children }) {
  return <p className="sip-quote">{children}</p>;
}

function Hero({ cfg }) {
  return (
    <section aria-labelledby="hero-title" className="sip-hero">
      <div className="sip-col">
        <p className="sip-eyebrow">{HERO.eyebrow}</p>
        <h1 id="hero-title" className="sip-h1">
          {HERO.h1}
        </h1>
        <p className="sip-sub">{HERO.sub}</p>

        <div className="sip-offer">
          <p className="sip-offer-title">{HERO.offer}</p>
          <p className="sip-offer-price">
            <s className="sip-old-price">
              <span className="sr-only">Was </span>
              {HERO.oldPrice}
            </s>{' '}
            <strong className="text-hls-ink">{HERO.offerNote}</strong>
          </p>
        </div>

        <div>
          <BookButton id="hero-cta" calendlyUrl={cfg.calendlyUrl} location="hero" className="btn-primary sip-cta mt-4">
            {CTA_LABEL}
          </BookButton>
          <p className="sip-micro">
            {withN(HERO.microBefore, cfg.callsPerWeek)}{' '}
            <WhatsAppLink location="hero" className="sip-wa-inline">
              <WhatsAppIcon size={17} />
              {WHATSAPP_DISPLAY}
            </WhatsAppLink>
          </p>
        </div>
      </div>
    </section>
  );
}

function S1Section() {
  return (
    <Section id="s1" title={S1.title}>
      {S1.paras.map((t) => (
        <P key={t}>{t}</P>
      ))}
      <P className="font-semibold">{S1.listIntro}</P>
      <ul className="mt-4 space-y-3">
        {S1.list.map((t) => (
          <li key={t} className="sip-check-card">
            <CheckIcon className="mt-0.5 text-hls-signal" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function S2Section({ cfg }) {
  return (
    <Section id="s2" title={S2.title} className="bg-hls-wash">
      {S2.intro.map((t) => (
        <P key={t}>{t}</P>
      ))}
      <PullQuote>{S2.quote1}</PullQuote>
      <P>{S2.twoPlaces}</P>
      {/* The same two places, drawn. The sentence above already says it, so screen readers skip this. */}
      <div aria-hidden="true" className="mt-5 space-y-3">
        <div className="sip-box">
          <p className="sip-box-tag">{LAYOUT.box1Tag}</p>
          <p className="sip-box-text">{LAYOUT.box1}</p>
        </div>
        <div className="sip-box sip-box-hl">
          <p className="sip-box-tag text-hls-signal-dark">{LAYOUT.box2Tag}</p>
          <p className="sip-box-text">{LAYOUT.box2}</p>
        </div>
      </div>
      {S2.middle.map((t) => (
        <P key={t}>{t}</P>
      ))}
      <P>{S2.loopLead}</P>
      <PullQuote>{S2.quote2}</PullQuote>
      {S2.end.map((t) => (
        <P key={t}>{t}</P>
      ))}
      <Cta cfg={cfg} location="s2" />
    </Section>
  );
}

function S3Section({ cfg }) {
  return (
    <Section id="s3" title={S3.title}>
      <P>{S3.para}</P>
      <P className="font-semibold">{S3.listIntro}</P>
      <ol className="mt-4 grid gap-3">
        {S3.list.map((t, i) => (
          <li key={t} className="sip-num-card">
            <span className="sip-num" aria-hidden="true">
              {i + 1}
            </span>
            <span>{t}</span>
          </li>
        ))}
      </ol>
      <P className="font-semibold">{S3.keep}</P>
      <Cta cfg={cfg} location="s3" />
    </Section>
  );
}

function S4Section({ cfg }) {
  const showTodo = cfg.showTodoMarkers;
  return (
    <Section id="s4" title={S4.title} className="bg-hls-wash">
      <P>{S4.intro}</P>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <p className="sip-compare">{S4.opd}</p>
        <p className="sip-compare sip-compare-hl">{S4.surgical}</p>
      </div>

      <div className="sip-callout">
        <p className="sip-callout-label">{LAYOUT.emtLabel}</p>
        <p className="mt-1.5">{S4.emt}</p>
      </div>

      <P>{S4.team}</P>
      <ul aria-hidden="true" className="sip-stats">
        {LAYOUT.teamStats.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <figure className="sip-story">
        <ul aria-hidden="true" className="sip-story-stats">
          {LAYOUT.prashantStats.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="mt-4">
          {S4.prashant} {S4.prashantQuoteLead}{' '}
          <span className="sip-story-quote">{S4.prashantQuote}</span>
        </p>
        {/* No video for now (client, 1 Dec 2026): the story stays text. */}
        {cfg.prashantVideoId && (
          <div className="mt-5">
            <VideoFacade id={cfg.prashantVideoId} title="Prashant Jha, HIM LIFE SCHOOL" />
          </div>
        )}
      </figure>

      <p className="sip-big">{S4.dontWait}</p>

      <P>{S4.proof}</P>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        {cfg.youtubeUrl ? (
          <a href={cfg.youtubeUrl} target="_blank" rel="noopener" className="btn-secondary sip-outline">
            {LAYOUT.youtube}
            <ExternalIcon />
          </a>
        ) : (
          showTodo && <Todo show>YouTube channel link (NEXT_PUBLIC_YOUTUBE_URL)</Todo>
        )}
        {cfg.googleReviewsUrl ? (
          <a href={cfg.googleReviewsUrl} target="_blank" rel="noopener" className="btn-secondary sip-outline">
            {LAYOUT.reviews}
            <ExternalIcon />
          </a>
        ) : (
          showTodo && <Todo show>Google reviews link (NEXT_PUBLIC_GOOGLE_REVIEWS_URL)</Todo>
        )}
      </div>
      <Cta cfg={cfg} location="s4" />
    </Section>
  );
}

function S5Section({ cfg }) {
  return (
    <Section id="s5" title={S5.title}>
      <div className="sip-price">
        <p className="sip-price-line">
          <s className="sip-old-price text-[22px]">
            <span className="sr-only">Was </span>
            {HERO.oldPrice}
          </s>
          <span className="sip-free">Free</span>
        </p>
        <p className="mt-4">{S5.price}</p>
        <p className="mt-4">{withN(S5.capacity, cfg.callsPerWeek)}</p>
        <Cta cfg={cfg} location="s5" className="mt-6" />
      </div>
    </Section>
  );
}

function S6Section() {
  return (
    <Section id="s6" title={S6.title} className="bg-hls-wash">
      {S6.paras.map((t) => (
        <P key={t}>{t}</P>
      ))}
    </Section>
  );
}

function S7Section({ cfg }) {
  return (
    <Section id="s7" title={S7.title}>
      <div className="mt-5 space-y-3">
        <p className="sip-choice">{S7.same}</p>
        <p className="sip-choice sip-choice-hl">{S7.thirty}</p>
      </div>
      <div id="final-cta" className="mt-8">
        <BookButton calendlyUrl={cfg.calendlyUrl} location="final" className="btn-primary sip-cta">
          {CTA_LABEL}
        </BookButton>
        {/* The script's sentence in full, then the green button (icon and number). */}
        <p className="mt-6 text-center text-hls-muted">{S7.talkFirst}</p>
        <WhatsAppLink location="final" label={`WhatsApp ${WHATSAPP_DISPLAY}`} className="btn-whatsapp sip-cta mt-3">
          <WhatsAppGlyph size={22} />
          {WHATSAPP_DISPLAY}
        </WhatsAppLink>
      </div>
      <p className="sip-signoff">{SIGN_OFF}</p>
    </Section>
  );
}

export default function SipPage({ cfg }) {
  return (
    <>
      <Header />
      <main id="main">
        <Hero cfg={cfg} />
        <S1Section />
        <S2Section cfg={cfg} />
        <S3Section cfg={cfg} />
        <S4Section cfg={cfg} />
        <S5Section cfg={cfg} />
        <S6Section />
        <S7Section cfg={cfg} />
      </main>
      <Footer cfg={cfg} />
      <StickyBar calendlyUrl={cfg.calendlyUrl} />
      <BookingListener />
      {!cfg.calendlyUrl && cfg.showTodoMarkers && (
        <p className="fixed left-2 top-2 z-50">
          <Todo show>Calendly link (NEXT_PUBLIC_CALENDLY_URL): Book buttons open WhatsApp until set</Todo>
        </p>
      )}
    </>
  );
}
