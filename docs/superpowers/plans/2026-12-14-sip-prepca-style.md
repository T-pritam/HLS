# /sip v3 (Prepca-style) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild /sip as a photo-led, card-heavy, animated page in the style of prepca.com, keeping every approved script line in order.

**Architecture:** New section components under `components/book/sip/v3/`, one CSS file `components/book/sip/v3/sip-v3.css`, new UI strings and sample data in `lib/book/sip-extras.mjs`. Booking plumbing (`BookButton`, `BookingListener`, `WhatsAppLink`, `client.js`) and the reusable SVG graphics in `graphics.js` stay.

**Tech Stack:** Next.js 15 app router, React 19, Tailwind 4, GSAP 3 (lazy), next/font, sharp (image build), Playwright (checks, from ~/projects/ImageDrive/node_modules).

**Spec:** `docs/superpowers/specs/2026-12-14-sip-prepca-style-design.md`

## Global Constraints

- Every word of `docs/sip-script.txt` appears on /sip in order (`npm run check:sip-copy` part 1).
- Any other text node on /sip is in `lib/book/script.js` allowed strings or in `lib/book/sip-extras.mjs` (`check:sip-copy` part 2).
- No Prepca text, images or logo. Brand colours only: #102030, #0C4373, #2B6EA3, #1273C2, #E4E9EC, #6A6E70, #8C97A0 (+ WhatsApp green, pen red #c8312b).
- Sample stats/testimonials/rating: `sample: true`, visible "Sample" tag.
- Reduced motion: no marquees, no reveals. No smooth-scroll library.
- No horizontal scroll at 360px width.

## Review Focus

- Phone 360–390px: hero photo columns and floating buttons must not overflow or cover the Book button → Task 5 Playwright check: `scrollWidth <= innerWidth` at 360 and no overlap of `#hero-cta` with floating bar on load.
- No Calendly URL in env (dev/prod now): every Book button must still open WhatsApp → Task 5 check: all `[data-cta]` have a non-empty href.
- JavaScript blocked / slow: content must be visible without GSAP (server-rendered final state) → Task 5 check with `javaScriptEnabled: false`: section titles visible (opacity 1).
- `prefers-reduced-motion`: marquee animation off → Task 5 check: computed `animation-name` is `none` on `.v3-marquee` under reduced motion.
- Copy check drift: extras strings rendered with different whitespace/entities → Task 4 runs `check:sip-copy` against a production build.

---

### Task 1: Placeholder photos

**Files:**
- Create: `scripts/build-sip-photos.mjs`, `public/book/sip/*.webp|*.jpg`, `docs/sip-photo-credits.md`

**Interfaces:**
- Produces: `public/book/sip/<name>-<w>.webp` and `.jpg` at widths 400 and 800 (portraits also 240). Names: `p-1`…`p-12` (portraits), `s-mentor`, `s-group`, `s-library`, `s-pressure`, `s-writing`, `s-grads`, `s-night`, `himakanth`.

- [ ] Step 1: script downloads Pexels IDs (map name→id in the script) at w=1280, resizes with sharp (portraits cropped 3:4 with `position: 'attention'`), writes webp q72 + jpg q78.
- [ ] Step 2: run `node scripts/build-sip-photos.mjs`; expected: every listed file exists, each < 120 KB.
- [ ] Step 3: credits doc lists name → Pexels URL. Commit.

### Task 2: Extras file and copy check

**Files:**
- Create: `lib/book/sip-extras.mjs`
- Modify: `scripts/sip-copy-check.mjs`

**Interfaces:**
- Produces: `export const NAV`, `PILLS` (one per section), `STATS` (array `{value:number, suffix, label, sample}`), `TESTIMONIALS` (array `{name, level, city, quote, photo, sample}`), `RATING` (`{value, count, label, sample}`), `BOOKING` (`{title, note, dayChip}`), `FLOAT` labels, `SAMPLE_TAG`, `PHOTO_ALT` map, and `export function extraStrings(): string[]` returning every UI string in the file.

- [ ] Step 1: copy check imports `extraStrings()` and adds them to `ALLOWED`; also allows date-chip text by pattern `/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/` and `/^\d{1,2}$/` and month names.
- [ ] Step 2: run against the current page: still PASS (extras unused yet). Commit.

### Task 3: v3 components and styles

**Files:**
- Create: `components/book/sip/v3/{SiteHeader,Hero,PhotoColumns,StatRow,ProblemCards,NightBento,BookingBlock,WhyUs,EmtRoad,Testimonials,PriceCard,PromiseCards,ChoicePanel,FloatingCtas,Reveal,Pill,TwoToneTitle}.js`, `components/book/sip/v3/sip-v3.css`
- Modify: `components/book/sip/SipPage.js` (compose v3), `app/(book)/layout.js` (add Plus Jakarta Sans as `--font-jakarta`), `components/book/sip/Motion.js` (add `data-reveal` fade-up and `data-countup`).

**Interfaces:**
- Consumes: `lib/book/script.js` exports, `sip-extras.mjs` exports, `BookButton({id, calendlyUrl, location, className, children})`, `WhatsAppLink({location, className, label, children})`, graphics `TwoPlaces, ScoreCard, Loop, ClinicCompare, AttemptsTimeline, SeasonTrack`.
- Produces: `SipPage({cfg})` default export unchanged; ids `hero-cta`, `final-cta` kept (StickyBar contract reused by `FloatingCtas`).

- [ ] Step 1: build sections in script order per spec "Page, top to bottom".
- [ ] Step 2: `npm run lint` clean; `npx next build` succeeds. Commit.

### Task 4: Copy check on a production build

- [ ] Step 1: `npx next start -p 3311` after build; `BASE_URL=http://localhost:3311 npm run check:sip-copy` → "Copy matches the script." Fix any drift. Commit.

### Task 5: Browser checks

**Files:**
- Create: `scripts/sip-v3-check.mjs` (Playwright via createRequire on ~/projects/ImageDrive/node_modules)

- [ ] Step 1: the five Review Focus checks plus screenshots at 390×844 and 1440×900 into the session scratchpad.
- [ ] Step 2: look at the screenshots, fix layout issues, rerun until all pass. Commit.

### Task 6: Deploy

- [ ] Step 1: merge `feat/sip-v3` into `master` (fast-forward), push. Watch `gh run watch`; expected success.
- [ ] Step 2: capture https://himlifeschool.com/sip at 390 and 1440 and confirm the new page is live.
