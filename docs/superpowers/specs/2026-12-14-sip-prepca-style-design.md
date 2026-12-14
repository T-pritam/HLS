# /sip v3: Prepca-style redesign

Date: 2026-12-14 · Approved in conversation with Irfan.

## Why

The client did not like the current /sip (text-led "answer sheet" look). He
wants the look and feel of his rival https://prepca.com/: photo-led, card-heavy,
lots of motion, scannable. Reference and inspiration only, not a copy: our own
brand, our own copy, our own layout code. No Prepca text, images or logo.

## Goals

- Same live content: every line of the approved script (`lib/book/script.js`,
  `docs/sip-script.txt`) stays on the page, in the same order.
- Prepca-style presentation: rounded photo collage in the hero that scrolls
  itself, pill section labels, two-tone headings (second line in brand blue),
  problem cards with faces, bento photo tiles, a path/road of steps, a booking
  block with a date strip, guarantee-style promise cards, testimonial marquee,
  rating card, navy closing panel, floating Book and WhatsApp buttons.
- Phone first, then tablet and desktop. Interactive: tick the problems that
  apply, hover/tap states, counters, marquees, scroll reveals.
- Deployed live (push to master runs the VPS deploy).

## Non-goals / anti-goals

- No new booking backend now (the calendar API is the next step). The booking
  block opens the existing Calendly popup.
- No invented facts presented as real. Sample stats/testimonials carry a small
  "Sample" tag until the client sends real ones.
- No scroll-jacking or smooth-scroll libraries (in-app browsers break).

## Approach (chosen)

Rebuild the /sip page components in place in the existing Next.js app
(Tailwind 4, GSAP already installed), keeping the booking plumbing
(`BookButton`, `BookingListener`, `WhatsAppLink`, `client.js`, Pixel). Other
options considered: a separate /sip-new route to compare (rejected: the user
wants the change live now, ads are not running yet); porting to a page
builder (rejected: loses the booking/Pixel plumbing).

## Content rules

- Script copy: unchanged, from `lib/book/script.js`, same order S1 to S7.
- New UI text (section pills, stat labels, nav, sample testimonials, image
  alts): only in `lib/book/sip-extras.mjs`. `scripts/sip-copy-check.mjs`
  imports it and allows exactly those strings.
- Placeholder photos: free Pexels photos (Pexels licence, no attribution
  needed) of Indian students and mentors, in `public/book/sip/`, listed with
  their source in `docs/sip-photo-credits.md`. Never labelled as HLS students.
  The real Himakanth photo (`public/himakanth.jpg`) is used as is.
- Sample data (stats, testimonials, rating) has `sample: true` and shows a
  small "Sample" tag. Swap by editing `sip-extras.mjs`.

## Page, top to bottom

1. Sticky white header: logo, in-page links (desktop), small Book button, WhatsApp.
2. Hero: pill eyebrow, H1 with the second half in blue, sub, offer chips
   (₹10,000 struck, Free this admission season), Book button, micro line with
   WhatsApp. Right: 3 columns of rounded photo pills scrolling up/down
   (CSS), floating "Free 30-min call" chip. Below: stat row with count-up.
3. S1: pill + title, paras beside a photo, then "You'll recognise some of
   these" as zig-zag cards with faces; tap to tick (counter). Book button.
4. S2 (navy): bento grid holding the quotes, two-places cards, 46/100 score
   card, loop graphic, closing paras. Book button.
5. S3: booking block, Prepca "pick my slot" style: left the takeaway
   checklist and mentor photo; right a booking card with the next 7 dates as
   chips (each opens Calendly) and the main Book button.
6. S4: photo bento (one-to-one vs OPD compare, EMT as a 4-stop road, team card
   with Himakanth photo and mentor faces, Prashant story card with the attempts
   timeline), "Don't wait 12 attempts" banner, proof row: rating card (sample),
   testimonial marquee (sample), YouTube button.
7. S5: price card (₹10,000 struck → Free, stamp), season track, capacity line.
8. S6: three promise cards with icons, guarantee style.
9. S7: navy rounded panel with the two choices, Book and WhatsApp.
10. Footer: logo, links, privacy.
11. Floating buttons: Book (left) and WhatsApp (right), shown after the hero,
    hidden near the final panel.

## Look

HLS brand colours (navy #102030, deep #0C4373, signal #1273C2, platinum).
Headings in a geometric sans (Plus Jakarta Sans 600/700), body Hanken
Grotesk. White and pale-blue wash sections with faint grid lines, 24px
rounded cards, soft shadows.

## Left to the builder

Exact spacing, breakpoints, animation timings, which photo goes where.
