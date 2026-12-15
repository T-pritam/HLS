/**
 * Copy for the /concepts pages (temporary, removed once a concept is picked).
 * Follows the client-approved mockup (15 Dec 2026): the script trimmed, no
 * eyebrows, Prashant Jha replaced by "one of our students". Lines come from
 * lib/book/script.js wherever the mockup kept them word for word.
 */
import { CTA_LABEL, GRAPHICS, HERO, LAYOUT, S2, S3, S4, S6, S7, STICKY_LABEL, WHATSAPP_DISPLAY } from '@/lib/book/script';

export { CTA_LABEL, STICKY_LABEL, WHATSAPP_DISPLAY };

export const C = {
  hero: {
    h1: HERO.h1,
    sub: "Failed CA Inter or Final before? Give it 30 minutes and find out what's actually going wrong.",
    offer: HERO.offer,
    oldPrice: HERO.oldPrice,
    free: HERO.offerNote,
    micro: 'Only a few calls a week. Rather talk first?',
  },
  marks: {
    score: GRAPHICS.score,
    of: GRAPHICS.scoreOf,
    piles: GRAPHICS.scoreReasons, // concept, recall, presentation, clock
    marked: 2,
    note: GRAPHICS.sameMistake,
  },
  loop: { arcs: GRAPHICS.loop.map((t) => t[0].toLowerCase() + t.slice(1)), blind: 2, attempt: 'attempt', centre: GRAPHICS.loopCentre },
  recognise: {
    title: "You'll recognise some of these",
    para: "It isn't because you didn't work hard. Something else is breaking your paper, and you can't see it from where you're sitting.",
    list: [
      'You crossed 40 in every paper and still missed the aggregate by a handful of marks.',
      "You walked out of the hall sure this time was different. It wasn't.",
      "Your mocks were fine. The real paper wasn't.",
      'You read the solution later and thought, "I knew this." In the hall, it just didn\'t come.',
      'The silly mistakes. The same ones as last time.',
    ],
    count: 'of 5 sound like you',
  },
  places: {
    title: S2.quote1,
    lead: 'Marks get lost in two places.',
    a: LAYOUT.box1,
    aTag: LAYOUT.box1Tag,
    b: LAYOUT.box2,
    bTag: LAYOUT.box2Tag,
    close: S2.quote2,
  },
  call: {
    title: S3.title,
    para: 'You bring your marksheets, certified copies if you have them, and we go through your attempt with you, paper by paper.',
    listIntro: S3.listIntro,
    list: S3.list,
    keep: S3.keep,
  },
  why: {
    title: 'HIM LIFE SCHOOL is not a coaching centre.',
    para: "We don't teach you CA again. We work on the student writing the paper: how you study, how you recall, how you write, and how you hold up when the clock is running.",
    opd: 'Coaching runs like an OPD.',
    opdSub: 'Hundreds of students, one lecture, one prescription.',
    team: 'We work more like a surgical team.',
    teamSub: 'One student, a full team, until the problem is fixed.',
    emt: 'We track mistakes, not marks.',
    emtSub: "That's our EMT method.",
    steps: ['Every mistake recorded', 'Why it happened', 'Whether it came back', 'We stop when it stops'],
    lead: 'The work is led by CA Himakanth Andhavarapu, with 6 chartered accountants, an in-house doctor and an IITian.',
    roles: {
      lead: 'CA Himakanth Andhavarapu',
      ca: 'Chartered accountant',
      doctor: 'In-house doctor',
      iit: 'IITian',
      student: 'You',
    },
    legend: ['6 chartered accountants', 'An in-house doctor', 'An IITian'],
  },
  story: {
    title: 'One of our students wrote CA 12 times.',
    para: 'In 8 of those attempts he scored 175+, and still didn\'t clear. Effort was never his problem. He cleared on his 13th attempt, after one call with Himakanth Sir and our mentorship.',
    quote: S4.prashantQuote.replace(/^"|"$/g, ''),
    by: 'In his own words',
    attempts: '12 attempts',
    over: '175+ in 8 of them',
    cleared: 'cleared on the 13th',
    dontWait: S4.dontWait,
  },
  reviews: {
    title: 'What our students say',
    para: 'Read our Google reviews, and read the bad ones too. We ask every student to.',
  },
  free: {
    capacity: 'The catch is capacity. Our mentors can only take a limited number of these calls a week, and they stop taking them once classes begin.',
    wontTitle: S6.title,
    wont: [
      ["We won't ask you for money.", ''],
      ["We won't push a programme on you.", ''],
      ["We also won't promise you a pass.", 'Nobody honest can promise that on a 30-minute call.'],
    ],
    parents: "If your parents want to join, bring them. We'd actually prefer it.",
  },
  choice: {
    title: S7.title,
    same: S7.same,
    thirty: S7.thirty,
    talk: "If you'd rather talk first, WhatsApp us on",
  },
};
