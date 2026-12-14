import BookButton from '../BookButton';
import WhatsAppLink from '../WhatsAppLink';
import { WhatsAppIcon } from '../icons';
import HeroFx from './HeroFx';
import { Heading, Photo, SampleTag } from './ui';
import { CTA_LABEL, GRAPHICS, HERO, WHATSAPP_DISPLAY, withN } from '@/lib/book/script';
import { PHOTO_ALT, STATS } from '@/lib/book/sip-extras.mjs';

export function Arrow() {
  return (
    <svg className="v4-btn-arrow" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function fmt(n, decimals) {
  return decimals ? n.toFixed(decimals) : n.toLocaleString('en-IN');
}

/** 46 out of 100, and the four things the number doesn't tell you. */
function ScoreGlass() {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="v4-glass v4-layer" style={{ '--depth': 22 }} aria-hidden="true">
      <div className="v4-glass-ring">
        <svg viewBox="0 0 84 84" width="84" height="84">
          <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="7" />
          <circle
            className="v4-ring"
            cx="42"
            cy="42"
            r={r}
            fill="none"
            stroke="#ff7a6e"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - 0.46)}
            style={{ '--c': c }}
            transform="rotate(-90 42 42)"
          />
        </svg>
        <p>
          <strong>{GRAPHICS.score}</strong>
          <span>{GRAPHICS.scoreOf}</span>
        </p>
      </div>
      <ul className="v4-glass-reasons">
        {GRAPHICS.scoreReasons.map((t, i) => (
          <li key={t} style={{ '--i': i }}>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The examiner's red pen: a circle drawn round "same mistake". */
function PenNote() {
  return (
    <div className="v4-pen v4-layer" style={{ '--depth': 34 }} aria-hidden="true">
      <svg viewBox="0 0 220 90" className="v4-pen-svg">
        <path d="M18 52c4-28 64-40 112-36 50 4 80 18 74 38-6 22-70 30-122 26C40 76 10 66 22 40" />
      </svg>
      <span>{GRAPHICS.sameMistake}</span>
    </div>
  );
}

export function StatRow() {
  return (
    <ul className="v4-stats">
      {STATS.map((s) => (
        <li key={s.label}>
          <p className="v4-stat-num">
            <span data-countup={s.value} data-decimals={s.decimals}>
              {fmt(s.value, s.decimals)}
            </span>
            {s.suffix && <span className="v4-stat-suffix">{s.suffix}</span>}
          </p>
          <p className="v4-stat-label">
            {s.label}
            <SampleTag show={s.sample} />
          </p>
        </li>
      ))}
    </ul>
  );
}

/**
 * Hero: light and airy. Copy on the left; on the right a still photo collage
 * (one large photo, two student faces, the 46/100 score card, the red-pen
 * note and the offer chip) that settles in on load and drifts with the
 * pointer on desktop (HeroFx). The headline rises in word by word (CSS, so
 * it never waits for a script).
 */
export default function Hero({ cfg }) {
  return (
    <section aria-labelledby="hero-title" className="v4-hero" data-hero>
      <HeroFx />
      <div className="v4-hero-glow" aria-hidden="true" />
      <div className="v4-wrap v4-hero-grid">
        <div className="v4-hero-copy">
          <p className="v4-eyebrow">
            <span className="v4-live-dot" aria-hidden="true" />
            {HERO.eyebrow}
          </p>
          <Heading as="h1" id="hero-title" className="v4-h1" text={HERO.h1} accent="exactly like your last one." split />
          <p className="v4-hero-sub">{HERO.sub}</p>

          <div className="v4-offer">
            <p className="v4-offer-title">{HERO.offer}</p>
            <p className="v4-offer-price">
              <s>
                <span className="sr-only">Was </span>
                {HERO.oldPrice}
              </s>
              <strong>{HERO.offerNote}</strong>
            </p>
          </div>

          <div className="v4-hero-actions">
            <BookButton id="hero-cta" calendlyUrl={cfg.calendlyUrl} location="hero" className="v4-btn">
              {CTA_LABEL}
              <Arrow />
            </BookButton>
          </div>
          <p className="v4-micro">
            {withN(HERO.microBefore, cfg.callsPerWeek)}{' '}
            <WhatsAppLink location="hero" className="v4-wa-inline">
              <WhatsAppIcon size={17} />
              {WHATSAPP_DISPLAY}
            </WhatsAppLink>
          </p>
        </div>

        <div className="v4-stage">
          <div className="v4-frame v4-layer" style={{ '--depth': 10 }}>
            <Photo name="h-main" kind="tall" alt={PHOTO_ALT.hero} priority sizes="(min-width: 1024px) 400px, 70vw" />
          </div>
          <div className="v4-face v4-face-a v4-layer" style={{ '--depth': 30 }} aria-hidden="true">
            <Photo name="p-7" kind="portrait" sizes="120px" />
          </div>
          <div className="v4-face v4-face-b v4-layer" style={{ '--depth': 26 }} aria-hidden="true">
            <Photo name="p-9" kind="portrait" sizes="120px" />
          </div>
          <ScoreGlass />
          <PenNote />
        </div>
      </div>
      <div className="v4-wrap">
        <StatRow />
      </div>
    </section>
  );
}
