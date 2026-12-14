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
import BookingCard from './v3/BookingCard';
import EmtRoad from './v3/EmtRoad';
import FloatingCtas from './v3/FloatingCtas';
import Hero from './v3/Hero';
import ProblemCards from './v3/ProblemCards';
import SiteHeader from './v3/SiteHeader';
import Testimonials, { RatingCard } from './v3/Testimonials';
import { Photo, Pill, TwoTone } from './v3/ui';
import './v3/sip-v3.css';
import { CTA_LABEL, HERO, LAYOUT, GRAPHICS, S1, S2, S3, S4, S5, S6, S7, SIGN_OFF, WHATSAPP_DISPLAY, withN } from '@/lib/book/script';
import { PHOTO_ALT, PILLS, TESTIMONIALS_TITLE } from '@/lib/book/sip-extras.mjs';

/**
 * /sip v3: the approved sales script (lib/book/script.js, locked, same order)
 * laid out in a photo-led, card-heavy style. Layout text and sample data
 * live in lib/book/sip-extras.mjs. One conversion (book the call, Calendly)
 * and one secondary action (WhatsApp). Styles: ./v3/sip-v3.css.
 * Motion: ./Motion.js (scroll reveals, counters, drawings, the loop).
 */

function Head({ id, pill, title, blue, tone = 'light', center = true }) {
  return (
    <div className={`v3-head ${center ? 'v3-center' : ''}`} data-reveal>
      <Pill tone={tone}>{pill}</Pill>
      <TwoTone id={`${id}-title`} text={title} blue={blue} />
    </div>
  );
}

function Cta({ cfg, location, className = '' }) {
  return (
    <div className={`v3-cta-row ${className}`}>
      <BookButton calendlyUrl={cfg.calendlyUrl} location={location} className="v3-btn v3-btn-lg">
        {CTA_LABEL}
      </BookButton>
    </div>
  );
}

function S1Section({ cfg }) {
  const [first, ...rest] = S1.paras;
  return (
    <section id="s1" aria-labelledby="s1-title" className="v3-section v3-grid-bg">
      <div className="v3-wrap">
        <Head id="s1" pill={PILLS.s1} title={S1.title} blue="read this" />
        <div className="v3-split">
          <div className="v3-prose" data-reveal>
            <p className="v3-lead">{first}</p>
            {rest.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <div className="v3-photo-card" data-reveal>
            <Photo name="s-pressure" alt={PHOTO_ALT.pressure} />
          </div>
        </div>
        <h3 className="v3-h3 v3-center">{S1.listIntro}</h3>
        <ProblemCards items={S1.list} />
        <Cta cfg={cfg} location="s1" className="v3-center" />
      </div>
    </section>
  );
}

function S2Section({ cfg }) {
  const [testSeries, silly] = S2.middle;
  return (
    <section id="s2" aria-labelledby="s2-title" className="v3-section v3-night">
      <div className="v3-wrap">
        <Head id="s2" pill={PILLS.s2} title={S2.title} blue="hasn't fixed it" tone="dark" />
        <div className="v3-bento">
          <div className="v3-tile v3-span-7" data-reveal>
            {S2.intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <p className="v3-quote">{S2.quote1}</p>
          </div>
          <div className="v3-tile v3-tile-photo v3-span-5" data-reveal>
            <Photo name="s-night" alt="" />
          </div>
          <div className="v3-tile v3-span-12" data-reveal>
            <p>{S2.twoPlaces}</p>
            <TwoPlaces />
          </div>
          <div className="v3-tile v3-span-6" data-reveal>
            <p>{testSeries}</p>
            <ScoreCard />
            <p className="v3-redline">{silly}</p>
          </div>
          <div className="v3-tile v3-span-6" data-reveal>
            <p>{S2.loopLead}</p>
            <Loop />
          </div>
          <div className="v3-tile v3-tile-hl v3-span-12" data-reveal>
            <p className="v3-quote v3-quote-lg">{S2.quote2}</p>
            <div className="v3-cols-2">
              {S2.end.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <Cta cfg={cfg} location="s2" />
          </div>
        </div>
      </div>
    </section>
  );
}

function S3Section({ cfg }) {
  return (
    <section id="s3" aria-labelledby="s3-title" className="v3-section v3-wash">
      <div className="v3-wrap">
        <Head id="s3" pill={PILLS.s3} title={S3.title} blue="on the call" />
        <p className="v3-intro v3-center" data-reveal>
          {S3.para}
        </p>
        <div className="v3-booking-grid">
          <div className="v3-takeaway" data-reveal>
            <div className="v3-takeaway-photo">
              <Photo name="s-mentor" alt={PHOTO_ALT.mentor} />
              <span className="v3-photo-chip">{GRAPHICS.paperByPaper}</span>
            </div>
            <div className="v3-takeaway-card">
              <p className="v3-takeaway-head">{S3.listIntro}</p>
              <ul className="v3-checks">
                {S3.list.map((t) => (
                  <li key={t}>
                    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="11" fill="#1273c2" />
                      <path d="M7 12.5l3.2 3.2 6.6-7" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="v3-keep">{S3.keep}</p>
            </div>
          </div>
          <BookingCard calendlyUrl={cfg.calendlyUrl} />
        </div>
      </div>
    </section>
  );
}

function TeamCard() {
  const [lead, cas, doctor, iitian] = LAYOUT.teamStats;
  return (
    <div className="v3-team">
      <div className="v3-team-photo">
        <Photo name="himakanth" kind="portrait" alt={PHOTO_ALT.himakanth} sizes="(min-width: 1024px) 220px, 40vw" />
      </div>
      <ul className="v3-team-list" aria-hidden="true">
        <li className="v3-team-lead">
          <PersonGlyph size={20} />
          {lead}
        </li>
        <li>
          <span className="v3-avatars">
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
    </div>
  );
}

function S4Section({ cfg }) {
  const showTodo = cfg.showTodoMarkers;
  return (
    <section id="s4" aria-labelledby="s4-title" className="v3-section v3-grid-bg">
      <div className="v3-wrap">
        <Head id="s4" pill={PILLS.s4} title={S4.title} blue="listen to us" />
        <p className="v3-intro v3-center" data-reveal>
          {S4.intro}
        </p>

        <div className="v3-bento v3-bento-light">
          <div className="v3-tile v3-span-8" data-reveal>
            <ClinicCompare opd={S4.opd} surgical={S4.surgical} />
          </div>
          <div className="v3-tile v3-tile-photo v3-span-4" data-reveal>
            <Photo name="s-mentor2" alt="" />
          </div>
          <div className="v3-tile v3-span-12" data-reveal>
            <p className="v3-tile-lead">{S4.emt}</p>
            <EmtRoad />
          </div>
          <div className="v3-tile v3-span-6" data-reveal>
            <p>{S4.team}</p>
            <TeamCard />
          </div>
          <figure className="v3-tile v3-tile-navy v3-span-6" data-reveal>
            <AttemptsTimeline />
            <p className="v3-story">
              {S4.prashant} {S4.prashantQuoteLead}{' '}
              <span className="v3-story-quote">{S4.prashantQuote}</span>
            </p>
            {cfg.prashantVideoId && (
              <div className="mt-5">
                <VideoFacade id={cfg.prashantVideoId} title="Prashant Jha, HIM LIFE SCHOOL" />
              </div>
            )}
          </figure>
        </div>

        <div className="v3-banner" data-reveal>
          <Photo name="s-grads" alt={PHOTO_ALT.grads} className="v3-banner-bg" sizes="100vw" />
          <p className="v3-banner-text">{S4.dontWait}</p>
        </div>

        <div className="v3-stories">
          <div className="v3-head v3-center" data-reveal>
            <Pill>{PILLS.stories}</Pill>
            <h3 className="v3-h2 v3-h2-sm">{TESTIMONIALS_TITLE}</h3>
            <p className="v3-intro">{S4.proof}</p>
          </div>
          <div className="v3-stories-grid">
            <div className="v3-stories-side">
              <RatingCard />
              <div className="v3-proof-links">
                {cfg.youtubeUrl ? (
                  <a href={cfg.youtubeUrl} target="_blank" rel="noopener" className="v3-btn-outline">
                    {LAYOUT.youtube}
                    <ExternalIcon />
                  </a>
                ) : (
                  showTodo && <Todo show>YouTube channel link (NEXT_PUBLIC_YOUTUBE_URL)</Todo>
                )}
                {cfg.googleReviewsUrl ? (
                  <a href={cfg.googleReviewsUrl} target="_blank" rel="noopener" className="v3-btn-outline">
                    {LAYOUT.reviews}
                    <ExternalIcon />
                  </a>
                ) : (
                  showTodo && <Todo show>Google reviews link (NEXT_PUBLIC_GOOGLE_REVIEWS_URL)</Todo>
                )}
              </div>
            </div>
            <Testimonials />
          </div>
        </div>
        <Cta cfg={cfg} location="s4" className="v3-center" />
      </div>
    </section>
  );
}

function S5Section({ cfg }) {
  return (
    <section id="s5" aria-labelledby="s5-title" className="v3-section v3-wash">
      <div className="v3-wrap">
        <Head id="s5" pill={PILLS.s5} title={S5.title} blue="right now" />
        <div className="v3-price" data-reveal>
          <div className="v3-price-badge">
            <s>
              <span className="sr-only">Was </span>
              {HERO.oldPrice}
            </s>
            <span className="v3-price-free">Free</span>
            <span className="v3-price-season">{HERO.offerNote}</span>
          </div>
          <div className="v3-price-body">
            <p className="v3-lead">{S5.price}</p>
            <SeasonTrack season={HERO.offerNote} />
            <p>{withN(S5.capacity, cfg.callsPerWeek)}</p>
            <div className="v3-cta-row">
              <BookButton calendlyUrl={cfg.calendlyUrl} location="s5" className="v3-btn v3-btn-lg">
                {CTA_LABEL}
              </BookButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function S6Section() {
  const glyphs = [NoMoneyGlyph, PromiseGlyph, FamilyGlyph];
  return (
    <section id="s6" aria-labelledby="s6-title" className="v3-section v3-grid-bg">
      <div className="v3-wrap">
        <Head id="s6" pill={PILLS.s6} title={S6.title} blue="won't do" />
        <ul className="v3-promises">
          {S6.paras.map((t, i) => {
            const G = glyphs[i];
            return (
              <li key={t} data-reveal>
                <span className="v3-promise-icon">
                  <G size={30} />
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
    <section id="s7" aria-labelledby="s7-title" className="v3-section v3-s7">
      <div className="v3-wrap">
        <div className="v3-panel" data-reveal>
          <div className="v3-panel-head">
            <Pill tone="dark">{PILLS.s7}</Pill>
            <TwoTone id="s7-title" text={S7.title} blue="your choice" />
          </div>
          <div className="v3-fork">
            <div className="v3-fork-card">
              <LoopGlyph className="text-hls-mist" />
              <p>{S7.same}</p>
            </div>
            <div className="v3-fork-card v3-fork-hl">
              <BreakoutGlyph className="text-[#7cc0f5]" />
              <p>{S7.thirty}</p>
            </div>
          </div>
          <div id="final-cta" className="v3-panel-cta">
            <BookButton calendlyUrl={cfg.calendlyUrl} location="final" className="v3-btn v3-btn-lg v3-btn-light">
              {CTA_LABEL}
            </BookButton>
            <p className="v3-talk-first">{S7.talkFirst}</p>
            <WhatsAppLink location="final" label={`WhatsApp ${WHATSAPP_DISPLAY}`} className="v3-btn-wa">
              <WhatsAppGlyph size={22} />
              {WHATSAPP_DISPLAY}
            </WhatsAppLink>
          </div>
          <p className="v3-signoff">{SIGN_OFF}</p>
        </div>
      </div>
    </section>
  );
}

export default function SipPage({ cfg }) {
  return (
    <div className="v3">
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
      <FloatingCtas calendlyUrl={cfg.calendlyUrl} />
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
