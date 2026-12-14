import { Fragment } from 'react';
import { SAMPLE_TAG } from '@/lib/book/sip-extras.mjs';

/**
 * Small building blocks shared by the /sip v4 sections.
 */

/** "01 — Is this you?": a chapter number, a thin rule and a short label. */
export function Chapter({ n, children, tone = 'light' }) {
  return (
    <p className={`v4-chapter ${tone === 'dark' ? 'v4-chapter-dark' : ''}`}>
      <span className="v4-chapter-n">{String(n).padStart(2, '0')}</span>
      <span className="v4-chapter-rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

/**
 * Splits text into words, each in its own span, for word-by-word motion.
 * The words stay one sentence for screen readers and the copy check.
 */
export function Words({ text, className = 'v4-w' }) {
  const words = text.split(' ');
  // The space sits between the word spans: inside an inline-block it would collapse.
  return words.map((w, i) => (
    <Fragment key={i}>
      <span className={className} style={{ '--i': i }}>
        <span>{w}</span>
      </span>
      {i < words.length - 1 ? ' ' : ''}
    </Fragment>
  ));
}

/**
 * A script heading with one phrase in italic serif. `accent` must be the
 * end of `text`. With `split`, every word gets its own span (hero intro).
 */
export function Heading({ as: Tag = 'h2', id, text, accent, className = 'v4-h2', split = false }) {
  const at = accent ? text.lastIndexOf(accent) : -1;
  const head = at > 0 ? text.slice(0, at).trimEnd() : text;
  const tail = at > 0 ? text.slice(at) : '';
  const words = (t, offset = 0) =>
    split ? t.split(' ').map((w, i, all) => (
      <Fragment key={i}>
        <span className="v4-w" style={{ '--i': i + offset }}>
          <span>{w}</span>
        </span>
        {i < all.length - 1 ? ' ' : ''}
      </Fragment>
    )) : t;
  return (
    <Tag id={id} className={className}>
      {words(head)}
      {tail && (
        <>
          {' '}
          <em className="v4-accent">{words(tail, head.split(' ').length)}</em>
        </>
      )}
    </Tag>
  );
}

/** Marks placeholder data until the client sends the real thing. */
export function SampleTag({ show = true }) {
  if (!show) return null;
  return <span className="v4-sample">{SAMPLE_TAG}</span>;
}

const KINDS = {
  portrait: { w: [240, 400], ratio: 4 / 3 },
  scene: { w: [400, 800], ratio: 3 / 4 },
  tall: { w: [480, 960], ratio: 5 / 4 },
  him: { w: [320, 640], ratio: 5 / 4 },
};

/**
 * One of the photos in public/book/sip (scripts/build-sip-photos.mjs):
 * WebP with a JPEG fallback, two widths each.
 */
export function Photo({ name, kind = 'scene', alt = '', sizes = '(min-width: 1024px) 40vw, 90vw', className = '', priority = false }) {
  const { w, ratio } = KINDS[kind];
  const [a, b] = w;
  const src = (x, ext) => `/book/sip/${name}-${x}.${ext}`;
  return (
    <picture className={className}>
      <source type="image/webp" srcSet={`${src(a, 'webp')} ${a}w, ${src(b, 'webp')} ${b}w`} sizes={sizes} />
      <img
        src={src(b, 'jpg')}
        srcSet={`${src(a, 'jpg')} ${a}w, ${src(b, 'jpg')} ${b}w`}
        sizes={sizes}
        width={b}
        height={Math.round(b * ratio)}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  );
}
