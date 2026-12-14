import { Photo, SampleTag } from './ui';
import { RATING, TESTIMONIALS } from '@/lib/book/sip-extras.mjs';

function Stars({ className = '' }) {
  return (
    <span className={`v3-stars ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 20 20">
          <path d="M10 1.8l2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

function Card({ t, hidden }) {
  return (
    <figure className="v3-tcard" aria-hidden={hidden || undefined}>
      <div className="v3-tcard-head">
        <span className="v3-tcard-face">
          <Photo name={t.photo} kind="portrait" sizes="56px" />
        </span>
        <div>
          <p className="v3-tcard-name">{t.name}</p>
          <p className="v3-tcard-level">{t.level}</p>
        </div>
      </div>
      <Stars />
      <blockquote className="v3-tcard-quote">{t.quote}</blockquote>
      <figcaption className="v3-tcard-city">
        {t.city}
        <SampleTag show={t.sample} />
      </figcaption>
    </figure>
  );
}

/** Rating card: the big number, stars, and how many reviews. */
export function RatingCard() {
  return (
    <div className="v3-rating" data-reveal>
      <p className="v3-rating-num">{RATING.value}</p>
      <Stars className="v3-stars-lg" />
      <p className="v3-rating-label">{RATING.label}</p>
      <p className="v3-rating-count">
        {RATING.count}
        <SampleTag show={RATING.sample} />
      </p>
    </div>
  );
}

/**
 * Testimonials as a slow sideways marquee (CSS). The second copy is only
 * there to make the loop seamless, so screen readers skip it. Hovering or
 * focusing pauses it; reduced motion turns it into a scrollable row.
 */
export default function Testimonials() {
  return (
    <div className="v3-marquee" tabIndex={0} role="region" aria-label="Testimonials">
      <div className="v3-marquee-track">
        {TESTIMONIALS.map((t) => (
          <Card key={t.name} t={t} />
        ))}
        {TESTIMONIALS.map((t) => (
          <Card key={`${t.name}-2`} t={t} hidden />
        ))}
      </div>
    </div>
  );
}
