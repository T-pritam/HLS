import BookButton from '../BookButton';
import WhatsAppLink from '../WhatsAppLink';
import { WhatsAppIcon } from '../icons';
import { Photo } from './ui';
import { CTA_LABEL, GRAPHICS, HERO, WHATSAPP_DISPLAY, withN } from '@/lib/book/script';
import { PHOTO_ALT } from '@/lib/book/sip-extras.mjs';

/**
 * The score slip: 46 out of 100 and where the marks went. The examiner's red
 * pen circles one line and writes "same mistake" beside it. This circle is
 * the page's one moment of motion: it draws itself once on load (CSS, about
 * 0.8s). With reduced motion it is simply there.
 */
function ScoreSlip() {
  const marked = 2; // "the presentation"
  return (
    <div className="v4-slip" aria-hidden="true">
      <p className="v4-slip-score">
        <strong>{GRAPHICS.score}</strong>
        <span>{GRAPHICS.scoreOf}</span>
      </p>
      <ul className="v4-slip-lines">
        {GRAPHICS.scoreReasons.map((t, i) => (
          <li key={t} className={i === marked ? 'is-marked' : undefined}>
            <span className="v4-marked">
              {t}
              {i === marked && (
                <svg className="v4-pen" viewBox="0 0 200 56" preserveAspectRatio="none">
                  <path pathLength="1" d="M14 30C16 12 80 5 130 7c44 2 64 12 62 24-2 14-56 20-110 18C36 47 6 40 12 24 16 14 30 10 44 9" />
                </svg>
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className="v4-slip-note">{GRAPHICS.sameMistake}</p>
    </div>
  );
}

/**
 * Hero: the headline and the offer on the left; on the right a real photo
 * from HIM LIFE SCHOOL (Himakanth holding up a marked paper) with the score
 * slip on it. No collage, no stats.
 */
export default function Hero({ cfg }) {
  return (
    <section aria-labelledby="hero-title" className="v4-hero">
      <div className="v4-wrap v4-hero-grid">
        <div className="v4-hero-copy">
          <p className="v4-eyebrow">{HERO.eyebrow}</p>
          <h1 id="hero-title" className="v4-h1">
            {HERO.h1}
          </h1>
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

          <BookButton id="hero-cta" calendlyUrl={cfg.calendlyUrl} location="hero" className="v4-btn v4-hero-btn">
            {CTA_LABEL}
          </BookButton>
          <p className="v4-micro">
            {withN(HERO.microBefore, cfg.callsPerWeek)}{' '}
            <WhatsAppLink location="hero" className="v4-wa-inline">
              <WhatsAppIcon size={17} />
              {WHATSAPP_DISPLAY}
            </WhatsAppLink>
          </p>
        </div>

        <div className="v4-hero-media">
          <div className="v4-hero-photo">
            <Photo name="hls-mentor-paper" alt={PHOTO_ALT.hero} priority sizes="(min-width: 1024px) 540px, 92vw" />
          </div>
          <ScoreSlip />
        </div>
      </div>
    </section>
  );
}
