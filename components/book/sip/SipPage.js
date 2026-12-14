import Footer from '../Footer';
import Todo from '../Todo';
import BookButton from './BookButton';
import BookingListener from './BookingListener';
import Motion from './Motion';
import VideoFacade from './VideoFacade';
import WhatsAppLink from './WhatsAppLink';
import { ExternalIcon, WhatsAppGlyph } from './icons';
import {
  AttemptsTimeline,
  BreakoutGlyph,
  ClinicCompare,
  DoctorGlyph,
  FamilyGlyph,
  GearGlyph,
  Loop,
  LoopGlyph,
  NoMoneyGlyph,
  PersonGlyph,
  PromiseGlyph,
  ScoreCard,
  SeasonTrack,
  TwoPlaces,
} from './graphics';
import BookingCard from './v4/BookingCard';
import Checklist from './v4/Checklist';
import Dock from './v4/Dock';
import Hero, { Arrow } from './v4/Hero';
import Quotes from './v4/Quotes';
import SiteHeader from './v4/SiteHeader';
import Stepper from './v4/Stepper';
import { Chapter, Heading, Photo, Words } from './v4/ui';
import './v4/sip-v4.css';
import { CTA_LABEL, HERO, LAYOUT, GRAPHICS, S1, S2, S3, S4, S5, S6, S7, SIGN_OFF, WHATSAPP_DISPLAY, withN } from '@/lib/book/script';
import { CHAPTERS, PHOTO_ALT, TESTIMONIALS_TITLE } from '@/lib/book/sip-extras.mjs';

/**
 * /sip v4: the approved sales script (lib/book/script.js, locked, same order)
 * in HIM LIFE SCHOOL's own premium look: navy and white, one italic serif
 * accent per heading, real photos, motion that explains. Layout text and
 * sample data live in lib/book/sip-extras.mjs. One conversion (book the
 * call) and one secondary action (WhatsApp). Styles: ./v4/sip-v4.css.
 * Motion: ./Motion.js (reveals, scrubbed quotes, the step line, counters).
 */

function Head({ n, id, label, title, accent, tone, className = '' }) {
  return (
    <div className={`v4-head ${className}`} data-reveal>
      <Chapter n={n} tone={tone}>
        {label}
      </Chapter>
      <Heading id={`${id}-title`} text={title} accent={accent} />
    </div>
  );
}

function Cta({ cfg, location, light = false, className = '' }) {
  return (
    <div className={`v4-cta-row ${className}`}>
      <BookButton calendlyUrl={cfg.calendlyUrl} location={location} className={`v4-btn ${light ? 'v4-btn-light' : ''}`}>
        {CTA_LABEL}
        <Arrow />
      </BookButton>
    </div>
  );
}

/** A big quote whose words light up one by one as it scrolls through the screen. */
function ScrubQuote({ text, className = '' }) {
  return (
    <p className={`v4-scrub ${className}`} data-scrub>
      <Words text={text} />
    </p>
  );
}

function S1Section({ cfg }) {
  const [first, ...rest] = S1.paras;
  return (
    <section id="s1" aria-labelledby="s1-title" className="v4-section">
      <div className="v4-wrap">
        <div className="v4-split">
          <div className="v4-split-media" data-reveal>
            <div className="v4-photo v4-photo-tall" data-parallax-img>
              <Photo name="s-think" alt={PHOTO_ALT.think} sizes="(min-width: 1024px) 40vw, 92vw" />
            </div>
          </div>
          <div>
            <Head n={1} id="s1" label={CHAPTERS.s1} title={S1.title} accent="read this" />
            <div className="v4-prose" data-reveal>
              <p className="v4-lead">{first}</p>
              {rest.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        </div>
        <div className="v4-check-wrap">
          <h3 className="v4-h3">{S1.listIntro}</h3>
          <Checklist items={S1.list} />
          <Cta cfg={cfg} location="s1" />
        </div>
      </div>
    </section>
  );
}

function S2Section({ cfg }) {
  const [testSeries, silly] = S2.middle;
  return (
    <section id="s2" aria-labelledby="s2-title" className="v4-section v4-dark">
      <div className="v4-wrap">
        <Head n={2} id="s2" label={CHAPTERS.s2} title={S2.title} accent="hasn't fixed it" tone="dark" className="v4-head-center" />
        <div className="v4-bento">
          <div className="v4-tile v4-span-7" data-reveal>
            {S2.intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <ScrubQuote text={S2.quote1} />
          </div>
          <div className="v4-tile v4-tile-photo v4-span-5" data-reveal>
            <div className="v4-tile-img" data-parallax-img>
              <Photo name="s-writing" alt={PHOTO_ALT.writing} sizes="(min-width: 1024px) 40vw, 92vw" />
            </div>
          </div>
          <div className="v4-tile v4-span-12" data-reveal>
            <p>{S2.twoPlaces}</p>
            <TwoPlaces />
          </div>
          <div className="v4-tile v4-span-6" data-reveal>
            <p>{testSeries}</p>
            <ScoreCard />
            <p className="v4-redline">{silly}</p>
          </div>
          <div className="v4-tile v4-span-6" data-reveal>
            <p>{S2.loopLead}</p>
            <Loop />
          </div>
          <div className="v4-tile v4-tile-hl v4-span-12" data-reveal>
            <ScrubQuote text={S2.quote2} className="v4-scrub-lg" />
            <div className="v4-cols2">
              {S2.end.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <Cta cfg={cfg} location="s2" light />
          </div>
        </div>
      </div>
    </section>
  );
}

function S3Section({ cfg }) {
  return (
    <section id="s3" aria-labelledby="s3-title" className="v4-section v4-paper">
      <div className="v4-wrap">
        <Head n={3} id="s3" label={CHAPTERS.s3} title={S3.title} accent="on the call" className="v4-head-center" />
        <p className="v4-intro v4-intro-center" data-reveal>
          {S3.para}
        </p>
        <div className="v4-book-grid">
          <div className="v4-takeaway" data-reveal>
            <div className="v4-photo v4-takeaway-photo">
              <Photo name="s-mentor" alt={PHOTO_ALT.mentor} sizes="(min-width: 1024px) 30vw, 92vw" />
              <span className="v4-photo-tag">{GRAPHICS.paperByPaper}</span>
            </div>
            <div className="v4-takeaway-body">
              <p className="v4-takeaway-head">{S3.listIntro}</p>
              <ol className="v4-know">
                {S3.list.map((t, i) => (
                  <li key={t}>
                    <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    {t}
                  </li>
                ))}
              </ol>
              <p className="v4-keep">{S3.keep}</p>
            </div>
          </div>
          <BookingCard calendlyUrl={cfg.calendlyUrl} />
        </div>
      </div>
    </section>
  );
}

function Team() {
  const [lead, cas, doctor, iitian] = LAYOUT.teamStats;
  return (
    <ul className="v4-team-list" aria-hidden="true">
      <li className="v4-team-lead">
        <PersonGlyph size={20} />
        {lead}
      </li>
      <li>
        <span className="v4-six">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} />
          ))}
        </span>
        {cas}
      </li>
      <li>
        <DoctorGlyph size={20} />
        {doctor}
      </li>
      <li>
        <GearGlyph size={20} />
        {iitian}
      </li>
    </ul>
  );
}

function S4Section({ cfg }) {
  const showTodo = cfg.showTodoMarkers;
  return (
    <section id="s4" aria-labelledby="s4-title" className="v4-section">
      <div className="v4-wrap">
        <Head n={4} id="s4" label={CHAPTERS.s4} title={S4.title} accent="listen to us" className="v4-head-center" />
        <p className="v4-intro v4-intro-center" data-reveal>
          {S4.intro}
        </p>
        <div className="v4-compare" data-reveal>
          <ClinicCompare opd={S4.opd} surgical={S4.surgical} />
        </div>

        <div className="v4-block" data-reveal>
          <p className="v4-block-lead">{S4.emt}</p>
          <Stepper />
        </div>

        <div className="v4-team" data-reveal>
          <div className="v4-team-photo">
            <Photo name="himakanth" kind="him" alt={PHOTO_ALT.himakanth} sizes="(min-width: 900px) 340px, 80vw" />
          </div>
          <div>
            <p className="v4-lead">{S4.team}</p>
            <Team />
          </div>
        </div>

        <figure className="v4-story" data-reveal>
          <AttemptsTimeline />
          <p className="v4-story-text">
            {S4.prashant} {S4.prashantQuoteLead}{' '}
            <span className="v4-story-quote">{S4.prashantQuote}</span>
          </p>
          {cfg.prashantVideoId && (
            <div className="mt-5">
              <VideoFacade id={cfg.prashantVideoId} title="Prashant Jha, HIM LIFE SCHOOL" />
            </div>
          )}
        </figure>

        <ScrubQuote text={S4.dontWait} className="v4-scrub-lg v4-scrub-light" />

        <div className="v4-stories">
          <div className="v4-stories-head" data-reveal>
            <Chapter n={4} tone="light">
              {CHAPTERS.stories}
            </Chapter>
            <h3 className="v4-h2 v4-h2-sm">{TESTIMONIALS_TITLE}</h3>
            <p className="v4-intro">{S4.proof}</p>
            <div className="v4-proof-links">
              {cfg.youtubeUrl ? (
                <a href={cfg.youtubeUrl} target="_blank" rel="noopener" className="v4-btn-ghost">
                  {LAYOUT.youtube}
                  <ExternalIcon />
                </a>
              ) : (
                showTodo && <Todo show>YouTube channel link (NEXT_PUBLIC_YOUTUBE_URL)</Todo>
              )}
              {cfg.googleReviewsUrl ? (
                <a href={cfg.googleReviewsUrl} target="_blank" rel="noopener" className="v4-btn-ghost">
                  {LAYOUT.reviews}
                  <ExternalIcon />
                </a>
              ) : (
                showTodo && <Todo show>Google reviews link (NEXT_PUBLIC_GOOGLE_REVIEWS_URL)</Todo>
              )}
            </div>
          </div>
          <Quotes />
        </div>
        <Cta cfg={cfg} location="s4" className="v4-cta-center" />
      </div>
    </section>
  );
}

function S5Section({ cfg }) {
  return (
    <section id="s5" aria-labelledby="s5-title" className="v4-section v4-paper">
      <div className="v4-wrap">
        <div className="v4-price">
          <div className="v4-price-type" data-reveal>
            <s className="v4-price-old" data-strike>
              <span className="sr-only">Was </span>
              {HERO.oldPrice}
            </s>
            <span className="v4-price-free">Free</span>
            <span className="v4-price-season">{HERO.offerNote}</span>
          </div>
          <div>
            <Head n={5} id="s5" label={CHAPTERS.s5} title={S5.title} accent="right now" />
            <div className="v4-prose" data-reveal>
              <p className="v4-lead">{S5.price}</p>
              <SeasonTrack season={HERO.offerNote} />
              <p>{withN(S5.capacity, cfg.callsPerWeek)}</p>
            </div>
            <Cta cfg={cfg} location="s5" />
          </div>
        </div>
      </div>
    </section>
  );
}

function S6Section() {
  const glyphs = [NoMoneyGlyph, PromiseGlyph, FamilyGlyph];
  return (
    <section id="s6" aria-labelledby="s6-title" className="v4-section">
      <div className="v4-wrap">
        <Head n={6} id="s6" label={CHAPTERS.s6} title={S6.title} accent="won't do" className="v4-head-center" />
        <ul className="v4-promises">
          {S6.paras.map((t, i) => {
            const G = glyphs[i];
            return (
              <li key={t} data-reveal>
                <span className="v4-promise-icon">
                  <G size={28} />
                </span>
                <p>{t}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function S7Section({ cfg }) {
  return (
    <section id="s7" aria-labelledby="s7-title" className="v4-section v4-dark v4-close">
      <div className="v4-wrap">
        <Head n={7} id="s7" label={CHAPTERS.s7} title={S7.title} accent="your choice" tone="dark" className="v4-head-center" />
        <div className="v4-fork">
          <div className="v4-fork-card v4-fork-same" data-reveal>
            <LoopGlyph className="text-hls-mist" />
            <p>{S7.same}</p>
          </div>
          <div className="v4-fork-card v4-fork-new" data-reveal>
            <BreakoutGlyph className="text-[#7cc0f5]" />
            <p>{S7.thirty}</p>
          </div>
        </div>
        <div id="final-cta" className="v4-final">
          <BookButton calendlyUrl={cfg.calendlyUrl} location="final" className="v4-btn v4-btn-light">
            {CTA_LABEL}
            <Arrow />
          </BookButton>
          <p className="v4-talk-first">{S7.talkFirst}</p>
          <WhatsAppLink location="final" label={`WhatsApp ${WHATSAPP_DISPLAY}`} className="v4-btn-wa">
            <WhatsAppGlyph size={22} />
            {WHATSAPP_DISPLAY}
          </WhatsAppLink>
        </div>
        <p className="v4-signoff">{SIGN_OFF}</p>
      </div>
    </section>
  );
}

export default function SipPage({ cfg }) {
  return (
    <div className="v4">
      <SiteHeader cfg={cfg} />
      <main id="main">
        <Hero cfg={cfg} />
        <S1Section cfg={cfg} />
        <S2Section cfg={cfg} />
        <S3Section cfg={cfg} />
        <S4Section cfg={cfg} />
        <S5Section cfg={cfg} />
        <S6Section />
        <S7Section cfg={cfg} />
      </main>
      <Footer cfg={cfg} wide />
      <Dock calendlyUrl={cfg.calendlyUrl} />
      <BookingListener />
      <Motion />
      {!cfg.calendlyUrl && cfg.showTodoMarkers && (
        <p className="fixed left-2 top-2 z-50">
          <Todo show>Calendly link (NEXT_PUBLIC_CALENDLY_URL): Book buttons open WhatsApp until set</Todo>
        </p>
      )}
    </div>
  );
}
