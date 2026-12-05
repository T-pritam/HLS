/**
 * The /sip copy. LOCKED: word for word from "HLS Sales Pitch: the base script"
 * (19 Nov 2026), approved by CA Himakanth Andhavarapu. Do not shorten, reword
 * or add lines here. Copy changes come through Irfan.
 *
 * The only strings not taken word for word from the script are in HERO,
 * STICKY_LABEL and WHATSAPP_MESSAGE (handoff section 2), plus the layout labels
 * in LAYOUT, which the handoff spells out and which are built from script words.
 *
 * `{N}` marks the number of calls a week (NEXT_PUBLIC_CALLS_PER_WEEK).
 * `scripts/sip-copy-check.mjs` checks the rendered page against the script.
 */

export const WHATSAPP_NUMBER = '917075985970';
export const WHATSAPP_DISPLAY = '70759 85970';
export const WHATSAPP_FOOTER = '+91 70759 85970';
export const WHATSAPP_MESSAGE = 'Hi, I want to book the free 30-minute mentorship call.';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
export const INSTAGRAM_HANDLE = 'himlifeschool';
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
export const WEBSITE_LABEL = 'himlifeschool.com';
export const WEBSITE_URL = 'https://himlifeschool.com';

export const CTA_LABEL = 'Book your free 30-minute mentorship call';
export const STICKY_LABEL = 'Book free 30-min call';
export const SIGN_OFF = 'HIM LIFE SCHOOL';

/** Hero (handoff section 3). Built from script lines. */
export const HERO = {
  eyebrow: "If you've failed CA before · Inter or Final",
  h1: 'If nothing changes, your next result will look exactly like your last one.',
  // For a later A/B test; not used yet.
  h1Alt: "If you've failed CA before, read this",
  sub: "Give it 30 minutes and find out what's actually going wrong.",
  offer: 'Free 30-minute one-to-one mentorship call with a CA mentor',
  oldPrice: '₹10,000',
  offerNote: 'Free this admission season',
  microBefore: 'Only {N} calls a week. Rather talk first?',
};

export const S1 = {
  title: "If you've failed CA before, read this",
  paras: [
    "This is for you if you've written CA and not cleared. Inter or Final. First failed attempt or fifth.",
    "We'll be straight with you, because most people around you won't be.",
    'If nothing changes, your next result will look exactly like your last one. Same books, same plan, same mistakes, same result.',
    "And it isn't because you didn't work hard. You did. You gave up weekends, family functions and a lot of sleep for this exam. You probably know the syllabus better than some people who've already cleared it.",
    "Something else is breaking your paper, and you can't see it from where you're sitting. That's not a weakness. Nobody can see their own blind spots.",
  ],
  listIntro: "You'll recognise some of these:",
  list: [
    'You crossed 40 in every paper and still missed the aggregate by a handful of marks.',
    "You walked out of the hall sure this time was different. It wasn't.",
    "Your mocks were fine. The real paper wasn't.",
    'You read the solution later and thought, "I knew this." In the hall, it just didn\'t come.',
    'The silly mistakes. The same ones as last time.',
  ],
};

export const S2 = {
  title: "Why studying harder hasn't fixed it",
  intro: [
    "Here's what nobody tells you. If studying more worked, every repeater would be a CA by now.",
    "Think about it. Every attempt adds hundreds of hours. The student on their fourth attempt has studied more than anyone in the room. They still don't clear.",
  ],
  quote1: "The exam doesn't care how hard you worked. It only marks what reaches the paper.",
  twoPlaces:
    "Marks get lost in two places. What you don't know, and what you know but can't get onto the paper in three hours. Your coaching worked on the first one. Nobody has looked at the second. That's where your attempts are going.",
  middle: [
    "Your test series doesn't help either. It gives you 46 out of 100. It doesn't tell you which question cost you, or whether it was the concept, the recall, the presentation or the clock. It definitely doesn't tell you it's the same mistake you made last time.",
    "Silly mistakes aren't silly when they cost you an attempt.",
  ],
  loopLead: "So you go back and study harder. Same method, same blind spot, same result. That's the loop.",
  quote2: "You're not a repeater. You're stuck in a loop nobody has diagnosed.",
  end: [
    "And the loop is expensive. Every failed attempt takes months you won't get back. Your batchmates are qualified and earning while you prepare again. Your family is waiting on one result. Each time, a little more of your confidence goes, and the longer it runs, the harder it gets to start again.",
    "So the real question isn't whether you can clear CA. It's how many more attempts you can afford before someone finds out what's going wrong.",
  ],
};

export const S3 = {
  title: 'What happens on the call',
  para: "We're offering you a 30-minute, one-to-one mentorship call with a CA mentor. You bring your marksheets, certified copies if you have them, and we go through your attempt with you, paper by paper.",
  listIntro: "By the end of the call, you'll know:",
  list: [
    'where your marks actually went',
    'whether you have a knowledge problem or a writing problem',
    'the mistakes you keep repeating, by name',
    'the first three things to change before your next attempt',
  ],
  keep: "That's yours to keep. If you never speak to us again, you still walk away with it.",
};

export const S4 = {
  title: 'Why you should listen to us',
  intro:
    "HIM LIFE SCHOOL is not a coaching centre. We don't teach you CA again. You've heard the syllabus enough times. We work on the student writing the paper: how you study, how you recall, how you write, and how you hold up when the clock is running.",
  opd: 'Coaching runs like an OPD. Hundreds of students, one lecture, one prescription.',
  surgical: 'We work more like a surgical team: one student, a full team, until the problem is fixed.',
  emt: "We track mistakes, not marks. Every mistake you make in practice is recorded, along with why it happened and whether it came back. We stop when it stops. That's our EMT method.",
  team:
    "The work is led by CA Himakanth Andhavarapu, with 6 chartered accountants, an in-house doctor and an IITian. Sometimes the problem isn't the syllabus at all. It's focus, fear, or the way you were taught to study. We have someone for that too.",
  prashant:
    "Prashant Jha wrote CA 12 times. In 8 of those attempts he scored 175+, and still didn't clear. Effort was never his problem. He cleared on his 13th attempt, after one call with Himakanth Sir and our mentorship.",
  prashantQuoteLead: 'In his own words:',
  prashantQuote: '"a beautiful word is going to be added to my name: CA."',
  dontWait: "Don't wait 12 attempts to find out what's wrong.",
  proof:
    "And don't take our word for any of this. Watch our students and their parents on our YouTube channel. Read our Google reviews, and read the bad ones too. We ask every student to.",
};

export const S5 = {
  title: "Why it's free right now",
  price: "This call used to cost ₹10,000. For this admission season, it's free.",
  capacity:
    "The catch is capacity. Our mentors can only take {N} of these calls a week, and they stop taking them once classes begin. After that, the slot isn't there.",
};

export const S6 = {
  title: "What we won't do",
  paras: [
    "We won't ask you for money. We won't push a programme on you. If you want to know how we'd work with you after the call, ask, and we'll tell you. If you don't ask, it won't come up.",
    "We also won't promise you a pass. Nobody honest can promise that on a 30-minute call. What we can promise is that you'll leave knowing why your marks aren't coming.",
    "If your parents want to join, bring them. We'd actually prefer it.",
  ],
};

export const S7 = {
  title: "So here's your choice",
  same: 'You can give this exam another attempt the same way, and hope it goes differently.',
  thirty: "Or you can give it 30 minutes and find out what's actually going wrong.",
  talkFirst: "If you'd rather talk first, WhatsApp us on 70759 85970.",
};

/** Layout labels the handoff specifies (section 4 "Layout" notes). */
export const LAYOUT = {
  box1: "What you don't know",
  box1Tag: 'Your coaching worked on this',
  box2: "What you know but can't get onto the paper in three hours",
  box2Tag: 'Nobody has looked at this',
  emtLabel: 'EMT method',
  teamStats: ['CA Himakanth Andhavarapu', '6 CAs', 'In-house doctor', 'IITian'],
  prashantStats: ['12 attempts', '175+ in 8 of them', 'cleared on the 13th'],
  youtube: 'YouTube channel',
  reviews: 'Google reviews',
};

/**
 * Labels inside the infographics. Each one is an exact piece of the script
 * (checked by scripts/sip-copy-check.mjs), so the drawings add no new copy.
 */
export const GRAPHICS = {
  loop: ['study harder', 'Same method', 'same blind spot', 'same result'],
  loopCentre: "That's the loop.",
  score: '46',
  scoreOf: 'out of 100',
  scoreReasons: ['the concept', 'the recall', 'the presentation', 'the clock'],
  opdHub: 'one lecture',
  opdCrowd: 'Hundreds of students',
  teamHub: 'one student',
  teamRing: 'a full team',
  logCols: ['mistake', 'why it happened', 'whether it came back'],
  logEnd: 'We stop when it stops.',
  stamp: 'yours to keep', sameMistake: 'same mistake',
  seasonEnd: 'once classes begin',
  seasonAfter: "the slot isn't there",
  paperByPaper: 'paper by paper',
};

/**
 * Temporary wording while the number of calls a week is not confirmed
 * (agreed with Irfan, 1 Dec 2026, to go live before Himakanth confirms it).
 * Once NEXT_PUBLIC_CALLS_PER_WEEK is set, the script's own words come back.
 */
export const WITHOUT_N = [
  ['Only {N} calls a week', 'Only a few calls a week'],
  ['only take {N} of these calls', 'only take a limited number of these calls'],
];

/** Fills {N} with the configured number, or uses the temporary wording above. */
export function withN(text, n) {
  if (n) return text.replaceAll('{N}', String(n));
  return WITHOUT_N.reduce((t, [from, to]) => t.replaceAll(from, to), text).replaceAll('{N}', '[N]');
}
