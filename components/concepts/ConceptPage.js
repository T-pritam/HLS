import Footer from '../book/Footer';
import Logo from '../book/Logo';
import BookButton from '../book/sip/BookButton';
import BookingListener from '../book/sip/BookingListener';
import WhatsAppLink from '../book/sip/WhatsAppLink';
import { ExternalIcon, WhatsAppGlyph, WhatsAppIcon } from '../book/sip/icons';
import BookingCard from '../book/sip/v4/BookingCard';
import Dock from '../book/sip/v4/Dock';
import Quotes from '../book/sip/v4/Quotes';
import { Photo } from '../book/sip/v4/ui';
import '../book/sip/v4/sip-v4.css';
import Checklist from './Checklist';
import { C, CTA_LABEL, STICKY_LABEL, WHATSAPP_DISPLAY } from './content';
import { Attempts, Opd, Pen, Split, TeamRing } from './Graphics';
import Motion from './Motion';
import Stage from './Stage';
import './concepts.css';

/**
 * One /concepts page. Both concepts share the content (the client's mockup)
 * and the body; they differ in the hero scene and the palette:
 *   a  "Where your marks went": light, 100 mark tiles fall onto the sheet
 *   b  "The loop": navy, a ring the student laps until the blind spot lifts out
 */

function Cta({ cfg, at, light = false }) {
  return (
    <BookButton calendlyUrl={cfg.calendlyUrl} location={at} className={`cx-btn ${light ? 'cx-btn-light' : ''}`}>
      {CTA_LABEL}
    </BookButton>
  );
}

function Header({ cfg, dark }) {
  return (
    <header className="cx-header">
      <div className="cx-wrap cx-header-row">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- separate root layout */}
        <a href="/" aria-label="HIM LIFE SCHOOL" className="cx-logo">
          <Logo tone={dark ? 'light' : 'dark'} priority className="block w-[96px] sm:w-[112px] [&_img]:w-full" />
        </a>
        <div className="cx-header-actions">
          <WhatsAppLink location="header" label={`WhatsApp ${WHATSAPP_DISPLAY}`} className="cx-header-wa">
            <WhatsAppIcon size={22} />
            <span>{WHATSAPP_DISPLAY}</span>
          </WhatsAppLink>
          <BookButton calendlyUrl={cfg.calendlyUrl} location="header" className="cx-btn cx-btn-sm">
            {STICKY_LABEL}
          </BookButton>
        </div>
      </div>
    </header>
  );
}

function HeroCopy({ cfg }) {
  const h = C.hero;
  return (
    <div className="cx-hero-copy">
      <h1 id="hero-title" className="cx-h1">
        {h.h1}
      </h1>
      <p className="cx-sub">{h.sub}</p>
      <div className="cx-offer">
        <p className="cx-offer-t">{h.offer}</p>
        <p className="cx-offer-price">
          <span className="cx-old">
            <s>
              <span className="sr-only">Was </span>
              {h.oldPrice}
            </s>
            <Pen kind="strike" delay="0.6" />
          </span>
          <strong>{h.free}</strong>
        </p>
      </div>
      <BookButton id="hero-cta" calendlyUrl={cfg.calendlyUrl} location="hero" className="cx-btn cx-btn-hero">
        {CTA_LABEL}
      </BookButton>
      <p className="cx-micro">
        {h.micro}{' '}
        <WhatsAppLink location="hero" className="cx-wa-inline">
          <WhatsAppIcon size={17} />
          {WHATSAPP_DISPLAY}
        </WhatsAppLink>
      </p>
    </div>
  );
}

function ReplayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
    </svg>
  );
}

/** Concept A: the marks. Fallback (no WebGL): the score slip. */
function MarksHero({ cfg }) {
  const m = C.marks;
  return (
    <section aria-labelledby="hero-title" className="cx-hero">
      <div className="cx-wrap cx-hero-grid">
        <HeroCopy cfg={cfg} />
        <Stage kind="marks" className="cx-stage-marks">
          <div className="cx-fallback cx-slip" aria-hidden="true">
            <p className="cx-slip-score">
              <strong>{m.score}</strong> <span>{m.of}</span>
            </p>
            <ul>
              {m.piles.map((t, i) => (
                <li key={t} className={i === m.marked ? 'is-marked' : ''}>
                  <span className="cx-circled">
                    {t}
                    {i === m.marked && <Pen kind="circle" />}
                  </span>
                  {i === m.marked && <em>{m.note}</em>}
                </li>
              ))}
            </ul>
          </div>
          <div className="cx-lbl cx-lbl-score" data-l="score" aria-hidden="true">
            <span>
              <strong data-score="">0</strong> {m.of}
            </span>
          </div>
          {m.piles.map((t, i) => (
            <div key={t} className={`cx-lbl cx-lbl-pile ${i === m.marked ? 'is-marked' : ''}`} data-l={i} data-fit="" aria-hidden="true">
              <span>
                <span className="cx-circled">
                  {t}
                  {i === m.marked && (
                    <svg viewBox="0 0 200 56" preserveAspectRatio="none" className="cx-pen cx-pen-live">
                      <path pathLength="1" d="M14 30C16 12 80 5 130 7c44 2 64 12 62 24-2 14-56 20-110 18C36 47 6 40 12 24 16 14 30 10 44 9" />
                    </svg>
                  )}
                </span>
                {i === m.marked && <em>{m.note}</em>}
              </span>
            </div>
          ))}
          <button type="button" className="cx-replay" data-replay="" aria-label="Drop the marks again">
            <ReplayIcon />
          </button>
        </Stage>
      </div>
    </section>
  );
}

/** Concept B: the loop. Fallback (no WebGL): a flat ring. */
function LoopHero({ cfg }) {
  const l = C.loop;
  const side = ['l', 'l', 'r', 'r'];
  return (
    <section aria-labelledby="hero-title" className="cx-hero">
      <div className="cx-wrap cx-hero-grid">
        <HeroCopy cfg={cfg} />
        <Stage kind="loop" className="cx-stage-loop">
          <svg viewBox="-200 -200 400 400" className="cx-fallback cx-ring2d" aria-hidden="true">
            <circle r="120" />
            {l.arcs.map((t, i) => {
              const a = ((135 + i * 90) * Math.PI) / 180;
              return (
                <text key={t} x={Math.cos(a) * 150} y={-Math.sin(a) * 150} textAnchor={side[i] === 'l' ? 'end' : 'start'} className={i === l.blind ? 'is-blind' : ''}>
                  {t}
                </text>
              );
            })}
            <text y="8" textAnchor="middle" className="cx-ring2d-c">
              {l.centre}
            </text>
          </svg>
          {l.arcs.map((t, i) => (
            <div key={t} className={`cx-lbl cx-lbl-arc ${i === l.blind ? 'is-blind' : ''}`} data-l={i} data-side={side[i]} data-fit="" aria-hidden="true">
              <span>
                <span className="cx-circled">
                  {t}
                  {i === l.blind && (
                    <svg viewBox="0 0 200 56" preserveAspectRatio="none" className="cx-pen cx-pen-live">
                      <path pathLength="1" d="M14 30C16 12 80 5 130 7c44 2 64 12 62 24-2 14-56 20-110 18C36 47 6 40 12 24 16 14 30 10 44 9" />
                    </svg>
                  )}
                </span>
              </span>
            </div>
          ))}
          <div className="cx-lbl cx-lbl-centre" data-l="centre" aria-hidden="true">
            <span>
              <small>{l.attempt}</small>
              <strong data-count="">1</strong>
            </span>
          </div>
        </Stage>
      </div>
    </section>
  );
}

function Recognise() {
  const r = C.recognise;
  return (
    <section aria-labelledby="recognise-title" className="cx-sec cx-s-recognise">
      <div className="cx-wrap cx-two">
        <div className="cx-intro">
          <h2 id="recognise-title" className="cx-h2">
            {r.title}
          </h2>
          <p className="cx-p">{r.para}</p>
        </div>
        <Checklist items={r.list} suffix={r.count} />
      </div>
    </section>
  );
}

function Places({ cfg }) {
  const p = C.places;
  return (
    <section aria-labelledby="places-title" className="cx-sec cx-s-places">
      <div className="cx-wrap">
        <h2 id="places-title" className="cx-h2 cx-h2-xl">
          {p.title}
        </h2>
        <p className="cx-p-lg">{p.lead}</p>
        <Split />
        <div className="cx-places">
          <div className="cx-place">
            <p className="cx-place-t">{p.a}</p>
            <p className="cx-place-tag" data-tag="">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              {p.aTag}
            </p>
          </div>
          <div className="cx-place cx-place-b">
            <p className="cx-place-t">{p.b}</p>
            <p className="cx-place-tag is-pen" data-tag="">
              <span className="cx-u">
                {p.bTag}
                <Pen kind="under" delay="0.3" />
              </span>
            </p>
          </div>
        </div>
        <p className="cx-statement" data-m="rise">
          {p.close}
        </p>
        <Cta cfg={cfg} at="places" light />
      </div>
    </section>
  );
}

function Call({ cfg }) {
  const c = C.call;
  return (
    <section id="book" aria-labelledby="call-title" className="cx-sec cx-s-call">
      <div className="cx-wrap cx-two cx-two-call">
        <div className="cx-intro">
          <h2 id="call-title" className="cx-h2">
            {c.title}
          </h2>
          <p className="cx-p">{c.para}</p>
          <h3 className="cx-h3">{c.listIntro}</h3>
          <ol className="cx-know">
            {c.list.map((t, i) => (
              <li key={t}>
                <span aria-hidden="true">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
          <p className="cx-keep">{c.keep}</p>
        </div>
        <div className="cx-book">
          <figure className="cx-book-photo">
            <Photo name="s-mentor" alt="A CA mentor going through a paper with a student" sizes="(min-width: 1024px) 520px, 92vw" />
          </figure>
          <div className="v4 cx-book-card" data-m="rise">
            <BookingCard calendlyUrl={cfg.calendlyUrl} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const w = C.why;
  const keys = ['CA', '+', 'IIT'];
  return (
    <section aria-labelledby="why-title" className="cx-sec cx-s-why">
      <div className="cx-wrap">
        <h2 id="why-title" className="cx-h2">
          {w.title}
        </h2>
        <p className="cx-p cx-measure">{w.para}</p>

        <div className="cx-clinic">
          <div className="cx-clinic-opd">
            <Opd />
            <p className="cx-clinic-t">{w.opd}</p>
            <p className="cx-clinic-s">{w.opdSub}</p>
          </div>
          <div className="cx-clinic-team" data-m="team">
            <TeamRing />
            <div>
              <p className="cx-clinic-t">{w.team}</p>
              <p className="cx-clinic-s">{w.teamSub}</p>
              <ul className="cx-legend" data-legend="">
                <li>
                  <span className="cx-key cx-key-lead" aria-hidden="true" />
                  {w.roles.lead}
                </li>
                {w.legend.map((t, i) => (
                  <li key={t}>
                    <span className="cx-key" aria-hidden="true">
                      {keys[i]}
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="cx-emt">
          <div>
            <h3 className="cx-h3 cx-h3-lg">{w.emt}</h3>
            <p className="cx-clinic-s">{w.emtSub}</p>
          </div>
          <div className="cx-emt-track" data-m="fill">
            <span className="cx-emt-rail" aria-hidden="true">
              <span data-bar="" />
            </span>
            <ol>
              {w.steps.map((t, i) => (
                <li key={t} data-step="">
                  <span className="cx-emt-dot" aria-hidden="true">
                    {i + 1}
                  </span>
                  <p>{t}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="cx-lead">
          <figure>
            <Photo name="himakanth" kind="him" alt="CA Himakanth Andhavarapu" sizes="(min-width: 900px) 240px, 60vw" />
          </figure>
          <p>{w.lead}</p>
        </div>
      </div>
    </section>
  );
}

function Story({ cfg }) {
  const s = C.story;
  const r = C.reviews;
  return (
    <section aria-labelledby="story-title" className="cx-sec cx-s-story">
      <div className="cx-wrap cx-two">
        <div className="cx-intro">
          <h2 id="story-title" className="cx-h2">
            {s.title}
          </h2>
          <p className="cx-p">{s.para}</p>
          <figure className="cx-quote">
            <blockquote>“{s.quote}”</blockquote>
            <figcaption>{s.by}</figcaption>
          </figure>
        </div>
        <Attempts />
      </div>

      <div className="cx-wrap">
        <div className="cx-dontwait">
          <p>{s.dontWait}</p>
          <Cta cfg={cfg} at="story" />
        </div>
        <div className="cx-reviews-head">
          <div>
            <h3 className="cx-h3 cx-h3-lg">{r.title}</h3>
            <p className="cx-p">{r.para}</p>
          </div>
          <div className="cx-proof-links">
            {cfg.googleReviewsUrl && (
              <a href={cfg.googleReviewsUrl} target="_blank" rel="noopener" className="cx-ghost">
                Google reviews
                <ExternalIcon />
              </a>
            )}
            {cfg.youtubeUrl && (
              <a href={cfg.youtubeUrl} target="_blank" rel="noopener" className="cx-ghost">
                YouTube channel
                <ExternalIcon />
              </a>
            )}
          </div>
        </div>
        <div className="v4 cx-reviews">
          <Quotes />
        </div>
      </div>
    </section>
  );
}

function Free({ cfg }) {
  const f = C.free;
  const h = C.hero;
  return (
    <section aria-labelledby="free-title" className="cx-sec cx-s-free">
      <div className="cx-wrap cx-two">
        <div className="cx-intro">
          <h2 id="free-title" className="cx-h2 cx-price">
            <span className="cx-old">
              <s>
                <span className="sr-only">Was </span>
                {h.oldPrice}
              </s>
              <Pen kind="strike" />
            </span>
            <span>{h.free}</span>
          </h2>
          <p className="cx-p">{f.capacity}</p>
          <Cta cfg={cfg} at="free" />
        </div>
        <div>
          <h3 className="cx-h3 cx-h3-lg">{f.wontTitle}</h3>
          <ul className="cx-wont">
            {f.wont.map(([a, b]) => (
              <li key={a}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span>
                  {a} {b && <span className="cx-wont-sub">{b}</span>}
                </span>
              </li>
            ))}
          </ul>
          <p className="cx-parents">{f.parents}</p>
        </div>
      </div>
    </section>
  );
}

function Choice({ cfg }) {
  const c = C.choice;
  return (
    <section aria-labelledby="choice-title" className="cx-sec cx-s-choice">
      <div className="cx-wrap">
        <h2 id="choice-title" className="cx-h2">
          {c.title}
        </h2>
        <div className="cx-fork" data-m="choice">
          <p className="cx-fork-same" data-same="">
            {c.same}
          </p>
          <p className="cx-fork-new" data-new="">
            {c.thirty}
          </p>
        </div>
        <div id="final-cta" className="cx-final">
          <Cta cfg={cfg} at="final" light />
          <p className="cx-talk">
            {c.talk}
            <WhatsAppLink location="final" label={`WhatsApp ${WHATSAPP_DISPLAY}`} className="cx-btn-wa">
              <WhatsAppGlyph size={20} />
              {WHATSAPP_DISPLAY}
            </WhatsAppLink>
          </p>
        </div>
      </div>
    </section>
  );
}

export const CONCEPTS = {
  a: { name: 'Concept A: where your marks went', Hero: MarksHero, dark: false },
  b: { name: 'Concept B: the loop', Hero: LoopHero, dark: true },
};

export default function ConceptPage({ id, cfg, k }) {
  const { Hero, dark } = CONCEPTS[id];
  return (
    <div className={`cx cx-${id}`}>
      <Header cfg={cfg} dark={dark} />
      <main id="main">
        <Hero cfg={cfg} />
        <Recognise />
        <Places cfg={cfg} />
        <Call cfg={cfg} />
        <Why />
        <Story cfg={cfg} />
        <Free cfg={cfg} />
        <Choice cfg={cfg} />
      </main>
      <Footer cfg={cfg} wide />
      <nav aria-label="Concepts" className="cx-switch">
        {Object.entries(CONCEPTS).map(([key, c]) => (
          <a key={key} href={`/concepts/${key}?k=${k}`} aria-current={key === id ? 'page' : undefined}>
            {c.name}
          </a>
        ))}
        <a href={`/concepts?k=${k}`}>All concepts</a>
      </nav>
      <div className="v4 cx-dock">
        <Dock calendlyUrl={cfg.calendlyUrl} />
      </div>
      <BookingListener />
      <Motion />
    </div>
  );
}
