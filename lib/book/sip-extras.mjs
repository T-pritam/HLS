/**
 * /sip v3: every piece of text on the page that is NOT from the approved
 * script (lib/book/script.js). Section labels, navigation, the booking card,
 * stats, testimonials and the rating card.
 *
 * Anything with `sample: true` is placeholder data until the client sends the
 * real numbers and reviews: it shows a small "Sample" tag on the page. To go
 * live with real data, edit the values here and set `sample: false`.
 *
 * scripts/sip-copy-check.mjs allows exactly the strings returned by
 * extraStrings(), so nothing else can slip onto the page.
 */

export const SAMPLE_TAG = 'Sample';

/** In-page links in the header (desktop). */
export const NAV = [
  { label: 'The problem', href: '#s2' },
  { label: 'The call', href: '#s3' },
  { label: 'Why us', href: '#s4' },
  { label: 'Free now', href: '#s5' },
];

/** Chapter marker above each section title ("01 — Is this you?"). */
export const CHAPTERS = {
  s1: 'Is this you?',
  s2: 'The real problem',
  s3: 'Your free call',
  s4: 'Why HIM LIFE SCHOOL',
  stories: 'Student stories',
  s5: 'This admission season',
  s6: 'Our promise',
  s7: 'Your next step',
};

/** Hero stat row. Count up on scroll. */
export const STATS = [
  { value: 30, decimals: 0, suffix: ' min', label: 'One-to-one call', sample: false },
  { value: 6, decimals: 0, suffix: '', label: 'Chartered accountants', sample: false },
  { value: 1200, decimals: 0, suffix: '+', label: 'Students mentored', sample: true },
  { value: 4.8, decimals: 1, suffix: '', label: 'Google rating', sample: true },
];

/** Google rating card next to the testimonials. */
export const RATING = { value: '4.8', count: '350+ reviews', label: 'Google rating', sample: true };

/** Checklist counter, shown once a line is ticked. */
export const TICKS = { suffix: 'of 5 sound like you' };

/** S3 booking card. Day chips are built from today's date in the browser. */
export const BOOKING = {
  title: 'Pick a day for your call',
  note: 'Choose a day, then a time that suits you.',
  today: 'Today',
  tomorrow: 'Tomorrow',
};

export const TESTIMONIALS_TITLE = 'What our students say';

/** Testimonial cards. Placeholder people and words until the client sends real ones. */
export const TESTIMONIALS = [
  {
    name: 'Ananya Reddy',
    level: 'CA Final cleared',
    city: 'Hyderabad',
    photo: 'p-2',
    quote: 'Three attempts, same score band. The call showed me I was losing marks in presentation, not concepts.',
    sample: true,
  },
  {
    name: 'Rahul Verma',
    level: 'CA Inter cleared',
    city: 'Delhi',
    photo: 'p-3',
    quote: 'My mentor kept a log of every mistake I made in practice. By the exam, the same ones had stopped coming back.',
    sample: true,
  },
  {
    name: 'Sneha Iyer',
    level: 'CA Final cleared',
    city: 'Chennai',
    photo: 'p-6',
    quote: 'I knew the syllabus. I could not finish the paper. We fixed the clock first, then everything else.',
    sample: true,
  },
  {
    name: 'Arjun Patel',
    level: 'CA Inter cleared',
    city: 'Ahmedabad',
    photo: 'p-1',
    quote: 'Nobody had looked at my answer sheets before. One hour with them and I knew exactly what to change.',
    sample: true,
  },
  {
    name: 'Kavya Nair',
    level: 'CA Final cleared',
    city: 'Kochi',
    photo: 'p-4',
    quote: 'My parents joined the first call. For the first time they understood what was actually going wrong.',
    sample: true,
  },
  {
    name: 'Vikram Singh',
    level: 'CA Final cleared',
    city: 'Jaipur',
    photo: 'p-5',
    quote: 'Fourth attempt, first time I walked out of the hall knowing it went differently. It did.',
    sample: true,
  },
];

/** Image descriptions (alt text). */
export const PHOTO_ALT = {
  hero: 'A CA student thinking over her books in a library',
  think: 'A student thinking about where his marks went',
  mentor: 'A CA mentor going through a paper with a student',
  himakanth: 'CA Himakanth Andhavarapu',
  group: 'Students studying together',
  writing: 'A student writing an answer paper',
  grads: 'Students celebrating their results',
};

/** Every string above that can appear as text on the page. */
export function extraStrings() {
  const out = [SAMPLE_TAG, TESTIMONIALS_TITLE, TICKS.suffix];
  out.push(...NAV.map((n) => n.label));
  out.push(...Object.values(CHAPTERS));
  out.push(...Object.values(BOOKING));
  for (const s of STATS) out.push(s.label, s.suffix.trim());
  out.push(RATING.value, RATING.count, RATING.label);
  for (const t of TESTIMONIALS) out.push(t.name, t.level, t.city, t.quote);
  return out.filter(Boolean);
}
