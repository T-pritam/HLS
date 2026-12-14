import Footer from '../Footer';
import Todo from '../Todo';
import BookButton from './BookButton';
import BookingListener from './BookingListener';
import VideoFacade from './VideoFacade';
import WhatsAppLink from './WhatsAppLink';
import { ExternalIcon, WhatsAppGlyph } from './icons';
import { AttemptsTimeline, ClinicCompare, DoctorGlyph, GearGlyph, Loop, PersonGlyph, ScoreCard, SeasonTrack, TwoPlaces } from './graphics';
import BookingCard from './v4/BookingCard';
import Checklist from './v4/Checklist';
import Dock from './v4/Dock';
import Hero from './v4/Hero';
import Quotes from './v4/Quotes';
import SiteHeader from './v4/SiteHeader';
import Stepper from './v4/Stepper';
import { Photo } from './v4/ui';
import './v4/sip-v4.css';
import { CTA_LABEL, HERO, LAYOUT, S1, S2, S3, S4, S5, S6, S7, SIGN_OFF, WHATSAPP_DISPLAY, withN } from '@/lib/book/script';
import { PHOTO_ALT, TESTIMONIALS_TITLE } from '@/lib/book/sip-extras.mjs';

/**
 * /sip: the approved sales script (lib/book/script.js, locked, same order)
 * set out like a letter from the mentors: one typeface, left-aligned text,
 * real HIM LIFE SCHOOL photos, graphics only where they explain. The design
 * rules are in DESIGN.md; styles in ./v4/sip-v4.css. Layout text and sample
 * data live in lib/book/sip-extras.mjs.
 *
 * Motion: the red pen in the hero draws once on load. Everything else moves
 * only when the visitor does something (tick a line, pick a day, swipe the
 * reviews), plus the EMT line filling as it scrolls past.
 */

function Title({ id, children }) {
  return (
    <h2 id={`${id}-title`} className="v4-h2">
      {children}
    </h2>
  );
}

function Cta({ cfg, location, light = false }) {
  return (
    <div className="v4-cta-row">
      <BookButton calendlyUrl={cfg.calendlyUrl} location={location} className={`v4-btn ${light ? 'v4-btn-light' : ''}`}>
        {CTA_LABEL}
      </BookButton>
    </div>
  );
}

function S1Section({ cfg }) {
  const [first, ...rest] = S1.paras;
  return (
    <section id="s1" aria-labelledby="s1-title" className="v4-section">
      <div className="v4-wrap v4-split">
        <div className="v4-col">
          <Title id="s1">{S1.title}</Title>
          <div className="v4-prose">
            <p className="v4-lead">{first}</p>
            {rest.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
        <figure className="v4-split-photo">
          <Photo name="hls-student-paper" alt={PHOTO_ALT.student} sizes="(min-width: 1024px) 420px, 92vw" />
        </figure>
      </div>
      <div className="v4-wrap">
        <div className="v4-col v4-check-wrap">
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
      <div className="v4-wrap v4-split">
        <div className="v4-col">
          <Title id="s2">{S2.title}</Title>
          <div className="v4-prose">
            {S2.intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <p className="v4-big">{S2.quote1}</p>
        </div>
        <figure className="v4-split-photo">
          <Photo name="hls-marked-page" kind="page" alt={PHOTO_ALT.page} sizes="(min-width: 1024px) 420px, 92vw" />
        </figure>
      </div>

      <div className="v4-wrap">
        <div className="v4-col v4-prose v4-gap">
          <p>{S2.twoPlaces}</p>
        </div>
        <div className="v4-breakout">
          <TwoPlaces />
        </div>

        <div className="v4-pair">
          <div>
            <p>{testSeries}</p>
            <ScoreCard />
            <p className="v4-redline">{silly}</p>
          </div>
          <div>
            <p>{S2.loopLead}</p>
            <Loop />
          </div>
        </div>

        <div className="v4-col v4-gap">
          <p className="v4-big">{S2.quote2}</p>
          <div className="v4-prose">
            {S2.end.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <Cta cfg={cfg} location="s2" light />
        </div>
      </div>
    </section>
  );
}

function S3Section({ cfg }) {
  return (
    <section id="s3" aria-labelledby="s3-title" className="v4-section v4-mist">
      <div className="v4-wrap">
        <div className="v4-col">
          <Title id="s3">{S3.title}</Title>
          <p className="v4-lead v4-prose">{S3.para}</p>
        </div>
        <div className="v4-book-grid">
          <div className="v4-know-wrap">
            <figure className="v4-know-photo">
              <Photo name="hls-himakanth-desk" alt={PHOTO_ALT.desk} sizes="(min-width: 1024px) 560px, 92vw" />
            </figure>
            <h3 className="v4-h3">{S3.listIntro}</h3>
            <ol className="v4-know">
              {S3.list.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
            <p className="v4-keep">{S3.keep}</p>
          </div>
          <BookingCard calendlyUrl={cfg.calendlyUrl} />
        </div>
      </div>
    </section>
  );
}

function Team() {
  const [lead, cas, doctor, iitian] = LAYOUT.teamStats;
  const rows = [
    [PersonGlyph, lead],
    [PersonGlyph, cas],
    [DoctorGlyph, doctor],
    [GearGlyph, iitian],
  ];
  return (
    <ul className="v4-team-list" aria-hidden="true">
      {rows.map(([G, t]) => (
        <li key={t}>
          <G size={20} />
          {t}
        </li>
      ))}
    </ul>
  );
}

function S4Section({ cfg }) {
  const showTodo = cfg.showTodoMarkers;
  return (
    <section id="s4" aria-labelledby="s4-title" className="v4-section">
      <div className="v4-wrap">
        <div className="v4-col">
          <Title id="s4">{S4.title}</Title>
          <p className="v4-lead v4-prose">{S4.intro}</p>
        </div>
        <div className="v4-breakout v4-compare">
          <ClinicCompare opd={S4.opd} surgical={S4.surgical} />
        </div>

        <div className="v4-col v4-gap">
          <p className="v4-prose">{S4.emt}</p>
          <Stepper />
        </div>

        <div className="v4-team v4-gap">
          <figure className="v4-team-photo">
            <Photo name="himakanth" kind="him" alt={PHOTO_ALT.himakanth} sizes="(min-width: 900px) 320px, 80vw" />
          </figure>
          <div>
            <p className="v4-lead">{S4.team}</p>
            <Team />
          </div>
        </div>

        <figure className="v4-story v4-gap">
          <AttemptsTimeline />
          <p className="v4-story-text">
            {S4.prashant} {S4.prashantQuoteLead} <span className="v4-story-quote">{S4.prashantQuote}</span>
          </p>
          {cfg.prashantVideoId && (
            <div className="mt-5">
              <VideoFacade id={cfg.prashantVideoId} title="Prashant Jha, HIM LIFE SCHOOL" />
            </div>
          )}
        </figure>

        <p className="v4-big v4-col v4-gap">{S4.dontWait}</p>

        <div className="v4-stories v4-gap">
          <div className="v4-col">
            <h3 className="v4-h3">{TESTIMONIALS_TITLE}</h3>
            <p className="v4-prose">{S4.proof}</p>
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
        <Cta cfg={cfg} location="s4" />
      </div>
    </section>
  );
}

function S5Section({ cfg }) {
  return (
    <section id="s5" aria-labelledby="s5-title" className="v4-section v4-mist">
      <div className="v4-wrap">
        <div className="v4-col">
          <Title id="s5">{S5.title}</Title>
          <p className="v4-price">
            {/* Struck through in the examiner's red pen (static: no motion). */}
            <s className="v4-price-old">
              <span className="sr-only">Was </span>
              {HERO.oldPrice}
            </s>
            <span className="v4-price-now">{HERO.offerNote}</span>
          </p>
          <div className="v4-prose">
            <p className="v4-lead">{S5.price}</p>
            <SeasonTrack season={HERO.offerNote} />
            <p>{withN(S5.capacity, cfg.callsPerWeek)}</p>
          </div>
          <Cta cfg={cfg} location="s5" />
        </div>
      </div>
    </section>
  );
}

function S6Section() {
  return (
    <section id="s6" aria-labelledby="s6-title" className="v4-section">
      <div className="v4-wrap">
        <div className="v4-col">
          <Title id="s6">{S6.title}</Title>
        </div>
        <ul className="v4-promises">
          {S6.paras.map((t) => (
            <li key={t}>
              <p>{t}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function S7Section({ cfg }) {
  return (
    <section id="s7" aria-labelledby="s7-title" className="v4-section v4-dark v4-close">
      <div className="v4-wrap">
        <div className="v4-col">
          <Title id="s7">{S7.title}</Title>
        </div>
        <div className="v4-fork">
          <p className="v4-fork-same">{S7.same}</p>
          <p className="v4-fork-new">{S7.thirty}</p>
        </div>
        <div id="final-cta" className="v4-final">
          <BookButton calendlyUrl={cfg.calendlyUrl} location="final" className="v4-btn v4-btn-light">
            {CTA_LABEL}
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
      {!cfg.calendlyUrl && cfg.showTodoMarkers && (
        <p className="fixed left-2 top-2 z-50">
          <Todo show>Calendly link (NEXT_PUBLIC_CALENDLY_URL): Book buttons open WhatsApp until set</Todo>
        </p>
      )}
    </div>
  );
}
