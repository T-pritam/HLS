import { SAMPLE_TAG } from '@/lib/book/sip-extras.mjs';

/**
 * Small building blocks shared by the /sip v3 sections.
 */

/** Rounded label above a section title. */
export function Pill({ children, tone = 'light' }) {
  return <p className={`v3-pill ${tone === 'dark' ? 'v3-pill-dark' : ''}`}>{children}</p>;
}

/**
 * A script heading with its last words in brand blue. `blue` must be the end
 * of `text`; the words stay one sentence for screen readers and the copy check.
 */
export function TwoTone({ as: Tag = 'h2', id, text, blue, className = '' }) {
  const at = blue ? text.lastIndexOf(blue) : -1;
  if (at <= 0) {
    return (
      <Tag id={id} className={`v3-h2 ${className}`}>
        {text}
      </Tag>
    );
  }
  return (
    <Tag id={id} className={`v3-h2 ${className}`}>
      {text.slice(0, at)}
      <span className="v3-blue">{text.slice(at)}</span>
    </Tag>
  );
}

/** Marks placeholder data until the client sends the real thing. */
export function SampleTag({ show = true }) {
  if (!show) return null;
  return <span className="v3-sample">{SAMPLE_TAG}</span>;
}

const WIDTHS = { portrait: [240, 400], scene: [400, 800] };

/**
 * One of the photos in public/book/sip (scripts/build-sip-photos.mjs):
 * WebP with a JPEG fallback, two widths each.
 */
export function Photo({ name, kind = 'scene', alt = '', sizes = '(min-width: 1024px) 40vw, 90vw', className = '', priority = false }) {
  const [a, b] = WIDTHS[kind];
  const src = (w, ext) => `/book/sip/${name}-${w}.${ext}`;
  const ratio = kind === 'portrait' ? 4 / 3 : 3 / 4;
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
