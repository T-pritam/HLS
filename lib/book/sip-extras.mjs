/**
 * /sip: every piece of text on the page that is NOT from the approved
 * script (lib/book/script.js): navigation, the booking card, the
 * testimonials and the rating. Kept short on purpose (DESIGN.md §8).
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

/** Google rating, shown once above the testimonials. */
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

/**
 * Testimonial cards. Placeholder people and words until the client sends real
 * ones. No stock faces next to names: each card shows the person's initials
 * until a real photo (with consent) arrives.
 */
export const TESTIMONIALS = [
  {
    name: 'Ananya Reddy',
    level: 'CA Final cleared',
    city: 'Hyderabad',
    quote: 'Three attempts, same score band. The call showed me I was losing marks in presentation, not concepts.',
    sample: true,
  },
  {
    name: 'Rahul Verma',
    level: 'CA Inter cleared',
    city: 'Delhi',
    quote: 'My mentor kept a log of every mistake I made in practice. By the exam, the same ones had stopped coming back.',
    sample: true,
  },
  {
    name: 'Sneha Iyer',
    level: 'CA Final cleared',
    city: 'Chennai',
    quote: 'I knew the syllabus. I could not finish the paper. We fixed the clock first, then everything else.',
    sample: true,
  },
  {
    name: 'Arjun Patel',
    level: 'CA Inter cleared',
    city: 'Ahmedabad',
    quote: 'Nobody had looked at my answer sheets before. One hour with them and I knew exactly what to change.',
    sample: true,
  },
  {
    name: 'Kavya Nair',
    level: 'CA Final cleared',
    city: 'Kochi',
    quote: 'My parents joined the first call. For the first time they understood what was actually going wrong.',
    sample: true,
  },
  {
    name: 'Vikram Singh',
    level: 'CA Final cleared',
    city: 'Jaipur',
    quote: 'Fourth attempt, first time I walked out of the hall knowing it went differently. It did.',
    sample: true,
  },
];

/** Image descriptions (alt text). Photos are HLS's own (scripts/build-sip-photos.mjs). */
export const PHOTO_ALT = {
  hero: 'CA Himakanth Andhavarapu holding up a marked answer paper at a table with students',
  student: 'A HIM LIFE SCHOOL student going through his marked answer paper',
  page: 'A practice answer page marked in red pen',
  desk: 'CA Himakanth Andhavarapu at his desk, talking with a student',
  himakanth: 'CA Himakanth Andhavarapu',
};

/** Two-letter initials for a name ("Ananya Reddy" -> "AR"). */
export const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/** Every string above that can appear as text on the page. */
export function extraStrings() {
  const out = [SAMPLE_TAG, TESTIMONIALS_TITLE, TICKS.suffix];
  out.push(...NAV.map((n) => n.label));
  out.push(...Object.values(BOOKING));
  out.push(RATING.value, RATING.count, RATING.label);
  for (const t of TESTIMONIALS) out.push(t.name, t.level, t.city, t.quote, initials(t.name));
  return out.filter(Boolean);
}
