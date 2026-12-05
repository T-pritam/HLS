import Header from '../Header';
import Footer from '../Footer';
import Todo from '../Todo';
import BookButton from './BookButton';
import BookingListener from './BookingListener';
import Motion from './Motion';
import RecognitionList from './RecognitionList';
import StickyBar from './StickyBar';
import VideoFacade from './VideoFacade';
import WhatsAppLink from './WhatsAppLink';
import { ExternalIcon, WhatsAppGlyph, WhatsAppIcon } from './icons';
import {
  AnswerSheet,
  AttemptsTimeline,
  BreakoutGlyph,
  ClinicCompare,
  FamilyGlyph,
  Loop,
  LoopGlyph,
  MistakeLog,
  NoMoneyGlyph,
  PromiseGlyph,
  ScoreCard,
  SeasonTrack,
  TakeawaySheet,
  TeamRoster,
  TwoPlaces,
} from './graphics';
import { CTA_LABEL, HERO, LAYOUT, S1, S2, S3, S4, S5, S6, S7, SIGN_OFF, WHATSAPP_DISPLAY, withN } from '@/lib/book/script';

/**
 * /sip: the sales script, presented as a mentor going through your answer
 * script. Copy comes from lib/book/script.js (locked); this file owns layout
 * only. One conversion (book the call, Calendly popup) and one secondary
 * action (WhatsApp). Infographics: ./graphics.js. Motion: ./Motion.js.
 *
 * Tones: night (navy, like the home page) for the hero, S2 and S7; paper and
 * wash for the rest. On desktop each section's heading stays pinned on the
 * left while its content scrolls on the right.
 */

function Section({ id, title, tone = 'paper', children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`sip-section sip-tone-${tone}`}>
      <div className="sip-grid">
        <div className="sip-rail">
          <h2 id={`${id}-title`} className="sip-h2">
            {title}
          </h2>
        </div>
        <div className="sip-body">{children}</div>
      </div>
    </section>
  );
}

function P({ children, className = '' }) {
  return <p className={`sip-p ${className}`}>{children}</p>;
}

/**
 * Book button. Section-end reminders (S2, S3, S4) are `quiet` (outlined), so
 * they never look like a second copy of the filled button nearby: filled is
 * kept for the hero, the S5 price box and the final call in S7.
 */
function Cta({ cfg, location, className = 'mt-10', quiet = false }) {
  return (
    <div className={className}>
      <BookButton calendlyUrl={cfg.calendlyUrl} location={location} className={quiet ? 'sip-cta sip-cta-quiet' : 'btn-primary sip-cta'}>
        {CTA_LABEL}
      </BookButton>
    </div>
  );
}

function OldPrice({ className = '' }) {
  return (
    <s className={`sip-old-price ${className}`}>
      <span className="sr-only">Was </span>
      {HERO.oldPrice}
    </s>
  );
}

function Hero({ cfg }) {
  return (
    <section aria-labelledby="hero-title" className="sip-hero">
      <div className="sip-hero-grid">
        <div className="sip-hero-copy">
          <p className="sip-eyebrow">{HERO.eyebrow}</p>
          <h1 id="hero-title" className="sip-h1">
            {HERO.h1}
          </h1>
          <p className="sip-sub">{HERO.sub}</p>

          <div className="sip-ticket">
            <p className="sip-ticket-title">{HERO.offer}</p>
            <p className="sip-ticket-price">
              <OldPrice /> <strong>{HERO.offerNote}</strong>
            </p>
          </div>

          <div>
            <BookButton id="hero-cta" calendlyUrl={cfg.calendlyUrl} location="hero" className="btn-primary sip-cta sip-cta-hero">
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
        <AnswerSheet />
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
      <P className="sip-lead-in">{S1.listIntro}</P>
      <RecognitionList items={S1.list} />
    </Section>
  );
}

function S2Section({ cfg }) {
  const [testSeries, silly] = S2.middle;
  return (
    <Section id="s2" title={S2.title} tone="night">
      {S2.intro.map((t) => (
        <P key={t}>{t}</P>
      ))}
      <p className="sip-quote">{S2.quote1}</p>
      <P>{S2.twoPlaces}</P>
      <TwoPlaces />
      <P>{testSeries}</P>
      <ScoreCard />
      <p className="sip-redline">{silly}</p>
      <P>{S2.loopLead}</P>
      <Loop />
      <p className="sip-quote">{S2.quote2}</p>
      {S2.end.map((t) => (
        <P key={t}>{t}</P>
      ))}
      <Cta cfg={cfg} location="s2" quiet />
    </Section>
  );
}

function S3Section({ cfg }) {
  return (
    <Section id="s3" title={S3.title}>
      <P>{S3.para}</P>
      <TakeawaySheet intro={S3.listIntro} items={S3.list} />
      <P className="sip-keep">{S3.keep}</P>
      <Cta cfg={cfg} location="s3" quiet />
    </Section>
  );
}

function S4Section({ cfg }) {
  const showTodo = cfg.showTodoMarkers;
  return (
    <Section id="s4" title={S4.title} tone="wash">
      <P>{S4.intro}</P>
      <ClinicCompare opd={S4.opd} surgical={S4.surgical} />

      <div className="sip-emt">
        <P>{S4.emt}</P>
        <MistakeLog />
      </div>

      <P>{S4.team}</P>
      <TeamRoster />

      <figure className="sip-story">
        <AttemptsTimeline />
        <p className="sip-story-text">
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
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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
      <Cta cfg={cfg} location="s4" quiet />
    </Section>
  );
}

function S5Section({ cfg }) {
  return (
    <Section id="s5" title={S5.title}>
      <div className="sip-price">
        <p className="sip-price-line">
          <OldPrice className="sip-old-price-lg" />
          <span className="sip-free">Free</span>
        </p>
        <p className="sip-price-text">{S5.price}</p>
        <SeasonTrack season={HERO.offerNote} />
        <p className="sip-price-text">{withN(S5.capacity, cfg.callsPerWeek)}</p>
        <Cta cfg={cfg} location="s5" className="mt-7" />
      </div>
    </Section>
  );
}

function S6Section() {
  const glyphs = [NoMoneyGlyph, PromiseGlyph, FamilyGlyph];
  return (
    <Section id="s6" title={S6.title} tone="wash">
      <ul className="sip-wont">
        {S6.paras.map((t, i) => {
          const G = glyphs[i];
          return (
            <li key={t}>
              <span className="sip-wont-icon">
                <G size={22} />
              </span>
              <p className="sip-p">{t}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

function S7Section({ cfg }) {
  return (
    <Section id="s7" title={S7.title} tone="night">
      <div className="sip-fork">
        <div className="sip-fork-card">
          <LoopGlyph className="text-hls-mist" />
          <p>{S7.same}</p>
        </div>
        <div className="sip-fork-card sip-fork-hl">
          <BreakoutGlyph className="text-[#5aa9ec]" />
          <p>{S7.thirty}</p>
        </div>
      </div>
      <div id="final-cta" className="mt-10">
        <BookButton calendlyUrl={cfg.calendlyUrl} location="final" className="btn-primary sip-cta">
          {CTA_LABEL}
        </BookButton>
        {/* The script's sentence in full, then the green button (icon and number). */}
        <p className="sip-talk-first">{S7.talkFirst}</p>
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
      <Header tone="dark" href="/" />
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
      <Footer cfg={cfg} wide />
      <StickyBar calendlyUrl={cfg.calendlyUrl} />
      <BookingListener />
      <Motion />
      {!cfg.calendlyUrl && cfg.showTodoMarkers && (
        <p className="fixed left-2 top-2 z-50">
          <Todo show>Calendly link (NEXT_PUBLIC_CALENDLY_URL): Book buttons open WhatsApp until set</Todo>
        </p>
      )}
    </>
  );
}
