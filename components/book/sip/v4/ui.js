import { SAMPLE_TAG } from '@/lib/book/sip-extras.mjs';

/**
 * Small building blocks shared by the /sip sections (DESIGN.md).
 */

/** Marks placeholder data until the client sends the real thing. */
export function SampleTag({ show = true }) {
  if (!show) return null;
  return <span className="v4-sample">{SAMPLE_TAG}</span>;
}

// Widths and height/width ratio of each photo kind (scripts/build-sip-photos.mjs).
const KINDS = {
  // Landscape 4:3 photos.
  scene: { w: [400, 800], ratio: 3 / 4 },
  // The hero photo, portrait 4:5.
  tall: { w: [480, 960], ratio: 5 / 4 },
  // Himakanth's portrait, 4:5.
  him: { w: [320, 640], ratio: 5 / 4 },
};

/**
 * One of the photos in public/book/sip: WebP with a JPEG fallback, two
 * widths each.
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
