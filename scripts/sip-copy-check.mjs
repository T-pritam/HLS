/**
 * Checks /sip against the approved script (docs/sip-script.txt), both ways:
 *
 *   1. Every word of the script appears on the page, in order (nothing
 *      dropped, nothing reordered).
 *   2. Every piece of text on the page is either a passage of the script or
 *      one of the strings the handoff allows (hero, sticky label, layout
 *      labels, footer). Anything else is reported.
 *
 *   npx next dev -p 3311          (or a production build: npx next start)
 *   BASE_URL=http://localhost:3311 node scripts/sip-copy-check.mjs
 *
 * The [N] in the script is compared with NEXT_PUBLIC_CALLS_PER_WEEK, read
 * from the environment or .env.local, as the page renders it.
 */
import { existsSync, readFileSync } from 'node:fs';
import { extraStrings } from '../lib/book/sip-extras.mjs';

if (existsSync('.env.local')) process.loadEnvFile('.env.local');
const BASE = process.env.BASE_URL ?? 'http://localhost:3311';
const N = process.env.NEXT_PUBLIC_CALLS_PER_WEEK?.trim() || '[N]';
const HAS_N = N !== '[N]';

// Handoff section 2 (hero, sticky label, WhatsApp message) and the layout
// labels the handoff spells out in section 4, plus the footer it specifies.
const ALLOWED = new Set([
  "If you've failed CA before · Inter or Final",
  "Give it 30 minutes and find out what's actually going wrong.",
  'Free 30-minute one-to-one mentorship call with a CA mentor',
  '₹10,000',
  'Free this admission season',
  HAS_N ? `Only ${N} calls a week. Rather talk first?` : 'Only a few calls a week. Rather talk first?',
  '70759 85970',
  'Book your free 30-minute mentorship call',
  'Book free 30-min call',
  "What you don't know",
  'Your coaching worked on this',
  "What you know but can't get onto the paper in three hours",
  'Nobody has looked at this',
  'EMT method',
  'CA Himakanth Andhavarapu',
  '6 CAs',
  'In-house doctor',
  'IITian',
  '12 attempts',
  '175+ in 8 of them',
  'cleared on the 13th',
  'YouTube channel',
  'Google reviews',
  'Free',
  'Was',
  '1',
  '2',
  '3',
  '4',
  // Footer
  '@himlifeschool',
  'himlifeschool.com',
  '+91 70759 85970',
  'Instagram',
  'Website',
  'WhatsApp',
  'Privacy',
  '·',
  // v3 layout text and sample data: lib/book/sip-extras.mjs (one place to edit).
  ...extraStrings(),
]);
const ALLOWED_PATTERNS = [
  /^© \d{4} .+ ·$/,
  /^TODO: /,
  // Numbers (stat counters, ticked count) and the booking card's day chips.
  /^[\d.,+]+$/,
  /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/,
  /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/,
];

const decode = (s) =>
  s
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&amp;/g, '&');
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const words = (s) =>
  norm(s)
    .split(' ')
    .map((w) => w.replace(/^["'(]+|[.,:;!?"')]+$/g, ''))
    .filter(Boolean);

const script = norm(
  readFileSync(new URL('../docs/sip-script.txt', import.meta.url), 'utf8')
    .split('\n')
    .filter((l) => !l.startsWith('#'))
    .join(' ')
    // Without N the page uses the temporary wording from lib/book/script.js.
    .replaceAll('only take [N] of these calls', HAS_N ? `only take ${N} of these calls` : 'only take a limited number of these calls')
    .replaceAll('[N]', N),
);

const html = await (await fetch(`${BASE}/sip`)).text();
const body = html
  .slice(html.indexOf('<body'))
  .replace(/<(script|style|noscript|template|title)[\s\S]*?<\/\1>/g, ' ')
  .replace(/<!--[\s\S]*?-->/g, '');
const nodes = body
  .split(/<[^>]+>/)
  .map((t) => norm(decode(t)))
  .filter(Boolean);
const page = nodes.join(' ');

let failures = 0;

// 1. Script words, in order.
const pageWords = words(page);
let at = 0;
const missing = [];
const scriptWords = words(script);
for (let i = 0; i < scriptWords.length; i++) {
  const w = scriptWords[i];
  const found = pageWords.indexOf(w, at);
  if (found === -1) {
    missing.push(scriptWords.slice(Math.max(0, i - 6), i + 6).join(' ') + `   <- "${w}"`);
    // Later misses usually follow from this one; report the first only.
    break;
  }
  at = found + 1;
}
if (missing.length) {
  failures++;
  console.log('FAIL  script word missing or out of order (first mismatch):');
  for (const m of missing) console.log('      ' + m);
} else {
  console.log(`PASS  all ${scriptWords.length} script words appear on /sip, in order`);
}

// 2. Nothing on the page that is not in the script or allowed.
const extra = nodes.filter((t) => !script.includes(t) && !ALLOWED.has(t) && !ALLOWED_PATTERNS.some((re) => re.test(t)));
if (extra.length) {
  failures++;
  console.log('FAIL  text on /sip that is not in the script or the allowed list:');
  for (const t of extra) console.log(`      "${t}"`);
} else {
  console.log(`PASS  all ${nodes.length} text pieces on /sip are script passages or allowed strings`);
}

// 3. Words that must be gone.
for (const bad of ['Group 1', 'Group I', 'omplimentary', 'FAQ', 'Blueprint', 'blueprint']) {
  if (page.includes(bad)) {
    failures++;
    console.log(`FAIL  "${bad}" is on the page`);
  }
}
if (!HAS_N) console.log('NOTE  NEXT_PUBLIC_CALLS_PER_WEEK is not set: checked against the temporary "a few" / "a limited number of" wording.');

console.log(failures ? `\n${failures} check(s) failed` : '\nCopy matches the script.');
process.exit(failures ? 1 : 0);
