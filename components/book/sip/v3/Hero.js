import BookButton from '../BookButton';
import WhatsAppLink from '../WhatsAppLink';
import { WhatsAppGlyph, WhatsAppIcon } from '../icons';
import { Photo, SampleTag } from './ui';
import { CTA_LABEL, HERO, WHATSAPP_DISPLAY, withN } from '@/lib/book/script';
import { PHOTO_ALT, STATS } from '@/lib/book/sip-extras.mjs';

// Three columns of rounded photo pills; the middle one runs the other way.
const COLUMNS = [
  ['p-2', 'p-1', 'p-7', 'p-9'],
  ['p-5', 'p-4', 'p-11', 'p-10'],
  ['p-6', 'p-3', 'p-12', 'p-8'],
];
const TINTS = ['#cfe3f5', '#ffd9c7', '#d8f0e3', '#e6dcf7'];

function PhotoColumns({ cfg }) {
  return (
    <div className="v3-cols-wrap">
      <div className="v3-cols" aria-label={PHOTO_ALT.hero} role="img">
        {COLUMNS.map((col, c) => (
          <div key={c} className={`v3-col ${c === 1 ? 'v3-col-down' : ''}`} aria-hidden="true">
            {/* Two copies, so the loop has no seam. */}
            <div className="v3-col-track">
              {[...col, ...col].map((name, i) => (
                <div key={i} className="v3-pillimg" style={{ background: TINTS[(i + c) % TINTS.length] }}>
                  <Photo name={name} kind="portrait" sizes="160px" priority={i < 2} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="v3-hero-chip">
        <span className="v3-live-dot" aria-hidden="true" />
        <span>{HERO.offerNote}</span>
        <WhatsAppLink location="hero-chip" label={`WhatsApp ${WHATSAPP_DISPLAY}`} className="v3-chip-wa" tabIndex={-1}>
          <WhatsAppGlyph size={22} />
        </WhatsAppLink>
      </div>
    </div>
  );
}

function fmt(n, decimals) {
  return decimals ? n.toFixed(decimals) : n.toLocaleString('en-IN');
}

export function StatRow() {
  return (
    <ul className="v3-stats" data-reveal>
      {STATS.map((s) => (
        <li key={s.label}>
          <p className="v3-stat-num">
            <span data-countup={s.value} data-decimals={s.decimals}>
              {fmt(s.value, s.decimals)}
            </span>
            {s.suffix && <span className="v3-stat-suffix">{s.suffix}</span>}
          </p>
          <p className="v3-stat-label">
            {s.label}
            <SampleTag show={s.sample} />
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function Hero({ cfg }) {
  const blue = 'exactly like your last one.';
  const at = HERO.h1.lastIndexOf(blue);
  return (
    <section aria-labelledby="hero-title" className="v3-hero">
      <div className="v3-wrap v3-hero-grid">
        <div className="v3-hero-copy">
          <p className="v3-pill v3-pill-outline">
            <span className="v3-live-dot" aria-hidden="true" />
            {HERO.eyebrow}
          </p>
          <h1 id="hero-title" className="v3-h1">
            {HERO.h1.slice(0, at)}
            <span className="v3-blue">{HERO.h1.slice(at)}</span>
          </h1>
          <p className="v3-hero-sub">{HERO.sub}</p>

          <div className="v3-offer">
            <p className="v3-offer-title">{HERO.offer}</p>
            <p className="v3-offer-price">
              <s>
                <span className="sr-only">Was </span>
                {HERO.oldPrice}
              </s>
              <strong>{HERO.offerNote}</strong>
            </p>
          </div>

          <BookButton id="hero-cta" calendlyUrl={cfg.calendlyUrl} location="hero" className="v3-btn v3-btn-lg">
            {CTA_LABEL}
          </BookButton>
          <p className="v3-micro">
            {withN(HERO.microBefore, cfg.callsPerWeek)}{' '}
            <WhatsAppLink location="hero" className="v3-wa-inline">
              <WhatsAppIcon size={17} />
              {WHATSAPP_DISPLAY}
            </WhatsAppLink>
          </p>
        </div>
        <PhotoColumns cfg={cfg} />
      </div>
      <div className="v3-wrap">
        <StatRow />
      </div>
    </section>
  );
}
