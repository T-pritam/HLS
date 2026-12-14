# /sip v4: our own premium look (replaces the v3 look)

Date: 2026-12-14 · From Irfan's feedback on v3.

## Why

v3 copied Prepca's signature pieces too closely (hero with three auto-scrolling
photo columns, blue pill labels, blue second-line headings, zig-zag face
cards, the road, the floating orange/green buttons, testimonial marquee and
rating card). The client gave Prepca as a reference only and would see v3 as a
copy. One photo (s-pressure) looks AI-generated.

## Goal

Premium, calm, clearly HIM LIFE SCHOOL: photo-led but editorial, GSAP motion
that explains rather than decorates, simple to read, interactive where it
helps the visitor see themselves in the story. Same locked script, same order.

## What changes (and what Prepca has that we no longer do)

| Prepca device (drop) | v4 instead |
|---|---|
| White hero, 3 scrolling pill photo columns | Navy hero, one large real photo in a framed card that reveals on load, a glass "46 out of 100" score card and a red-pen "same mistake" note layered on it with mouse/scroll parallax, cursor spotlight |
| Blue pill section labels | Chapter markers: "01" + thin rule + small label |
| Blue second-line headings | Sans headings with one italic serif accent phrase |
| Zig-zag pain cards with faces | Numbered checklist rows (01–05); tap draws a tick; a meter fills "x of 5" |
| Bento with photo tiles | Clean two-column layouts; scroll-scrubbed word highlight on the two big quotes |
| Road journey | Horizontal 4-step stepper; the line fills as you scroll |
| Slot-booking calendar card | A "ticket" (perforated) with a swipeable day strip |
| Testimonial marquee + rating card | One featured quote at a time (arrows, swipe, autoplay progress), rating as a line |
| Rounded blue "still confused" panel | Full-bleed navy close with two choice cards (the "same way" card greys out on hover) |
| Left orange + right green floating buttons | One centred dock (Book + WhatsApp) after the hero |

Kept: script copy and order, booking plumbing, sample-data rules
(`sip-extras.mjs`, "Sample" tags), copy check, browser checks, reduced
motion = no motion, native scroll only (no pinning, no smooth-scroll library).

## Photos

Natural Pexels photos only (no studio/AI look): hero `h-main` (16504585, a
student thinking at a library table, New Delhi), S1 `s-think` (7129033), S2
`s-writing` (hands writing notes), S3 `s-mentor` (a mentor and a student at a
table). `s-pressure` removed. Rejected: an OMR-sheet close-up (CA papers are
written answers) and a red-pen close-up (a child's notebook).

## Update: the v3 + v4 mix (same day)

Irfan: v3 felt more interactive but read as a replica; v4 alone looked too
plain. Choices made: light hero (like v3) and bring back face cards in S1,
the dark card grid in S2, several review cards at once, and light, airy
sections with centred headings.

- Hero: light with a dot grid; a still collage (main photo, two student
  faces, score card, red-pen note) that settles in and drifts with the
  pointer. Still no scrolling photo columns.
- S1: face cards in a two-column grid (numbered, tick, meter), no zig-zag.
- S2: dark card grid; the two big quotes still light up word by word.
- S4 stories: a swipeable row of review cards with arrows; nothing moves on
  its own (no marquee).
- Himakanth photo recropped to 4:5 anchored right, so he is fully in frame.
