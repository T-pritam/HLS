# DESIGN.md: HIM LIFE SCHOOL /sip

The design rules for himlifeschool.com/sip. Read this before changing how the
page looks. It exists to remove the "AI-generated" look from the current page
(live 14 Dec 2026) without losing what the client liked: bright, photo-led,
interactive, easy to read on a phone.

Status: built 14 Dec 2026. Nothing here changes the approved script
(`lib/book/script.js` stays word for word). Still open: the middle dot in the
hero eyebrow (locked script, ask the client) and the sample data (§2, #15).
`scripts/sip-v4-check.mjs` measures the rules it can: one typeface, no
italic, no all-caps, shadows only on the ticket and dock, left-aligned
headings, only the five chosen photos, and only the pen moving on load.

---

## 1. Who the page is for

- **Reader:** an Indian CA student who has failed Inter or Final at least once.
  They are usually on a phone, often inside Instagram or Facebook, tired, a bit
  ashamed, and wary of coaching sales pitches. Parents often read over their
  shoulder.
- **Job:** get them to book one free 30-minute call, or message on WhatsApp.
- **Feeling we want:** "these people have actually looked at papers like mine."
  The page should feel calm and real, like a mentor talking to you. It should
  not feel like a startup landing page.

## 2. What reads as AI-made today (the audit)

The most obvious problems come first. Each item says where it is on the page
and what to do about it.

| # | Tell | Where it is now | Fix |
|---|---|---|---|
| 1 | One phrase in every heading set in italic serif (Fraunces) | All 8 headings ("*read this*", "*on the call*"…) | Remove. Headings get one typeface and one colour. Emphasis comes from the words. |
| 2 | Numbered chapter labels "01 ── IS THIS YOU?" in tracked all-caps above every heading | S1–S7 and Stories | Remove. The sections aren't steps. Keep numbers only where content really is a sequence: the 4 EMT steps and the 13 attempts timeline. |
| 3 | Animation everywhere: word-by-word headline, fade-up on every block, scroll-lit words, counting numbers, parallax photos, cursor spotlight, pulsing dot, cards lifting on hover | Whole page | Keep one designed moment (see §6). Keep only motion that answers a tap. |
| 4 | Glass card with blur ("46 out of 100") and soft radial glows, dot grids, gradient washes | Hero, S2, S3, S5 | Flat surfaces. White, one light tint, navy. No blur, glows or dot grids. |
| 5 | Every block is the same rounded card with the same soft shadow | Face cards, takeaway, ticket, review cards, stats, S2 tiles | Use a card only for a real object: a review, the booking ticket. Everything else is plain text on the page. Two corner sizes, used by meaning (§4). |
| 6 | Big number + small label stat row ("30 min / 6 CAs / 1,200+ / 4.8") | Under the hero | Drop the row. "6 chartered accountants" already sits in the team section. Show the rating once, with the reviews. Remove sample numbers until real ones arrive. |
| 7 | Tilted "polaroid" stock faces floating around a photo | Hero collage | One real HIM LIFE SCHOOL photo (§7). No rotated cut-outs. |
| 8 | Stock faces on the "You'll recognise these" cards | S1 | Remove the faces. These lines are the reader's own thoughts, so a stranger's face doesn't fit. Make them tappable lines with a tick. |
| 9 | Icons in tinted rounded squares | S6 promises, S2 "two places" | Remove the tile behind them. Use a small line icon inline, or no icon. |
| 10 | "→" on every button | All Book buttons | Remove. The label already says what happens. |
| 11 | Middle-dot strings ("A · B") | Rating line, review meta, hero eyebrow | Rating and meta: separate lines. The hero eyebrow's " · " is in the locked script, so ask the client before changing it. |
| 12 | Near-black navy gradients (#0b1724 → #102030) | S2, S7 | Solid brand navy #102030, no gradient. |
| 13 | Three typefaces (Plus Jakarta Sans, Hanken Grotesk, Fraunces) | Site-wide | One family (§4). |
| 14 | Centred text, centred again, then left-aligned | Headings centred, prose left | Left-aligned everywhere. A centred line is allowed only on the final call to book. |
| 15 | "Sample" tags all over | Stats, rating, reviews | Expected until real data arrives. Then remove the tags and the sample content they mark. |

## 3. The idea that makes it ours

**The examiner's red pen.** HIM LIFE SCHOOL's whole promise is that someone
finally goes through your paper and marks where the marks went. So the one
bold element on the page is a red pen correcting something. It appears once,
in the hero. Everything else stays quiet: bright white, brand blue, real
photos and plain type.

Why this isn't a default: a red pen on a CA answer sheet belongs to this
subject only. It is the moment the call is about. Glass cards, glows and
italic accents could sit on any course page.

Keep it modest: v2 ("your paper, examined") leaned on the paper theme too hard
and the client rejected it. Use it once, small, in red, and keep the rest
bright and photo-led, as the client asked.

## 4. Tokens

### Colour (brand guidelines v1.0 + two working colours)

| Name | Hex | Use |
|---|---|---|
| Navy | `#102030` | Headings, body text, dark sections (solid, no gradient) |
| Brand blue | `#1273C2` | Book buttons, links, the one highlight per screen |
| Deep blue | `#0C4373` | Hover/pressed state of blue, small labels |
| Mist | `#EEF3F8` | The only tint: alternate section background, input fills |
| White | `#FFFFFF` | Page background, cards |
| Red pen | `#D6453A` | Corrections only: the hero pen mark, strike-through on ₹10,000, the "silly mistakes" underline. Never decoration. |
| WhatsApp green | `#25D366` | WhatsApp buttons only |

Body text on white uses navy at full strength. For secondary text use
`#4B5866`, never lighter. Text on navy is white or `#C9D4DD`.

### Type

- **One family: Plus Jakarta Sans** (already loaded). Drop Fraunces and Hanken
  Grotesk. Weights 400 (body), 600 (labels, buttons), 800 (headings).
  Numbers use tabular figures (`font-variant-numeric: tabular-nums`).
- Scale, at a 1.25 ratio: 16 / 18 (body on phone / desktop) · 20 · 25 · 31 ·
  39 · 49 (hero on desktop). Hero on phone: 34.
- Headings: weight 800, letter-spacing −0.02em, line-height 1.1, sentence case,
  one colour, no accents.
- Body: 18px, line-height 1.6, max 65 characters a line (about 620px).
- No all-caps labels and no tracked-out eyebrows. If something needs a label,
  write it in sentence case at 15px weight 600.
- The red-pen marks are drawn SVG strokes, not a handwriting font.

### Shape and depth

- Corners: **12px** on buttons and inputs, **20px** on real objects (booking
  ticket, review cards, photos). Nothing else is rounded.
- One shadow, used only on the booking ticket and the phone dock:
  `0 12px 32px -16px rgba(16, 32, 48, .35)`. No other shadows.
- Borders: 1px `#DCE5EE` where a boundary is needed. Avoid boxes inside boxes.

### Spacing

- 8px base. Section padding 72px on phones, 120px on desktop.
- Reading column 620px, left-aligned. Photos and graphics may break out to
  the 1120px container.

## 5. Layout

The script is a letter from mentors, so the page reads like one: a single
left-aligned column of text, broken up by photos and graphics that explain.

```
HERO (white)
┌────────────────────────────────────────────────────────────┐
│ logo                          The call  Why us  [WA] [Book]│
│                                                            │
│ If you've failed CA before · Inter or Final                │
│ If nothing changes, your next     ┌──────────────────────┐ │
│ result will look exactly like     │  real HLS photo:     │ │
│ your last one.                    │  mentor + student    │ │
│                                   │  over an answer book │ │
│ Give it 30 minutes and find out   │   ┌───────────────┐  │ │
│ what's actually going wrong.      │   │ 46/100  ◯ red │  │ │
│                                   │   │ pen circles   │  │ │
│ Free 30-minute call  ₹10,000 Free │   │ "same mistake"│  │ │
│ [ Book your free 30-minute call ] │   └───────────────┘  │ │
│ Only a few calls a week. WhatsApp └──────────────────────┘ │
└────────────────────────────────────────────────────────────┘

BODY (white / mist alternating, navy for S2 and S7)
        ┌──────────── 620px text column ────────────┐
        │ Heading                                    │
        │ paragraph…                                 │
        └────────────────────────────────────────────┘
   ┌───────────── 1120px breakout: photo or graphic ─────────────┐
   └──────────────────────────────────────────────────────────────┘
        ┌────────────────────────────────────────────┐
        │ next paragraph…                            │
        └────────────────────────────────────────────┘
```

Section by section:

| Section | Layout |
|---|---|
| Hero | As drawn. One real photo, one score slip, one red-pen moment. No collage, no stats row. |
| S1 Is this you | Text column; then the 5 "recognise these" lines as a tappable list (tick appears, "3 of 5 sound like you" below). No faces, no cards. One photo breakout. |
| S2 Why harder hasn't worked | Navy section, text column. Two-places graphic, the loop and the score as breakouts. The two big lines set as large type in the column, not animated. |
| S3 The call | Mist section. Left: what you'll know (plain numbered list, since it's a real list of four). Right/below: the booking ticket (the one card with a shadow). |
| S4 Why us | Clinic comparison graphic, EMT 4 steps (numbered: a real sequence), team with Himakanth's photo, Prashant's 13-attempt timeline, then reviews: real review cards in a swipe row. |
| S5 Why free | Text column with ₹10,000 struck through in red pen. No giant "Free". |
| S6 What we won't do | Three short paragraphs, no icon tiles. |
| S7 Your choice | Navy, the two choices side by side as text, one centred Book button and WhatsApp. |

## 6. Motion budget

- **One designed moment:** on load, the red pen draws a circle round the
  mistake on the score slip in the hero (about 0.8s, once). Nothing else
  animates by itself.
- **Motion that answers the visitor (welcome):** a tick drawing in when a
  "recognise these" line is tapped, a selected day chip, the review row
  sliding when an arrow is pressed, the dock sliding up on phones, the EMT
  line filling as you scroll past it (it explains a sequence).
- **Remove:** word-by-word headline, fade-up on every block, scroll-lit
  words, counting numbers, photo parallax, cursor spotlight, pulsing dot,
  hover lift on cards, the hero collage drifting.
- `prefers-reduced-motion`: nothing moves at all; the circle is drawn.

## 7. Photos

Decision 14 Dec 2026: frames from HLS's Instagram reels were tried and were
not good enough. The page keeps the Pexels placeholders (hero, S1, S2, S3)
plus Himakanth's own photo until the client sends real photos. The order
below is what to ask the client for.

The stock photos are the largest remaining tell. Replace them in this order:

1. **Hero:** a real mentor and student at a table, going through an answer
   book or marksheet. Landscape, natural light, no posing to camera.
2. **Himakanth:** the current chess photo works, kept at 4:5 with him fully
   in frame.
3. **Team:** one group photo of the actual mentors (the 6 CAs, doctor, IITian).
4. **Prashant:** a photo of him, with consent.
5. **Reviews:** real students' photos next to their real words, with consent.
   Use initials in a circle if there's no photo. Never use a stock face next to a
   real name.

Rules: real people and real rooms only, no rotated or floating cut-outs, no
stock graduation-cap photos, and don't present a placeholder as a student.
Everyone pictured must have agreed to appear in ads.

## 8. Words on the page (outside the locked script)

- Buttons say exactly what happens: "Book your free 30-minute mentorship
  call", "WhatsApp us". No arrows, no "Get started".
- Sentence case everywhere. No labels the reader doesn't need ("Student
  stories" above "What our students say" says it twice; keep one).
- Nothing written to impress: no "premium", "world-class", "transform".

## 9. Floor (must stay true)

- Phones from 360px, no sideways scroll, tap targets 44px or larger.
- Works inside the Instagram and Facebook in-app browsers: no scroll-jacking
  or pinned sections.
- Visible keyboard focus, text contrast 4.5:1 or better, everything readable
  without JavaScript.
- The copy check (`npm run check:sip-copy`) and browser checks
  (`scripts/sip-v4-check.mjs`) pass before every deploy.

## 10. Before shipping a change, check

- [ ] Could this section sit on any other course site? If yes, it's a default: change it.
- [ ] Is there more than one thing moving without being touched? Remove it.
- [ ] Is anything rounded, shadowed or labelled just for decoration? Remove it.
- [ ] Does any heading use a second typeface, colour or italic? Remove it.
- [ ] Is every photo a real HIM LIFE SCHOOL photo, or clearly a placeholder waiting for one?
- [ ] Take one accessory off before publishing.
