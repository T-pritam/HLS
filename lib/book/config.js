import 'server-only';

/**
 * Every changeable business value for /book, read from the environment in one
 * place. Each value has a safe default. Unset display values are `null`, and
 * the UI hides them or says "to be confirmed"; it never shows a placeholder as
 * if it were a fact.
 *
 * NEXT_PUBLIC_* values are display values. They are passed to client
 * components as props through getPublicConfig(), never imported there.
 * Secrets are only reachable through getServerConfig().
 */

function env(name) {
  const value = process.env[name];
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : null;
}

function flag(name, fallback) {
  const value = env(name);
  if (value === null) return fallback;
  return /^(1|true|yes|on)$/i.test(value);
}

function positiveInt(name, fallback) {
  const value = env(name);
  if (value === null) return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : fallback;
}

function oneOf(name, allowed, fallback) {
  const value = env(name);
  return value !== null && allowed.includes(value) ? value : fallback;
}

/** Display values. Safe to render. */
export function getPublicConfig() {
  return {
    // TODO(PM): legal entity name for the footer and legal pages.
    legalEntityName: env('NEXT_PUBLIC_LEGAL_ENTITY_NAME'),
    // TODO(PM): support contacts. Hidden in production while unset.
    supportPhone: env('NEXT_PUBLIC_SUPPORT_PHONE'),
    supportWhatsApp: env('NEXT_PUBLIC_SUPPORT_WHATSAPP'),
    supportEmail: env('NEXT_PUBLIC_SUPPORT_EMAIL'),
    // TODO(Himakanth): consultant name. Not assumed to be the mentor.
    consultantName: env('NEXT_PUBLIC_CONSULTANT_NAME'),
    // TODO(Himakanth): consultation length in minutes.
    durationMin: positiveInt('NEXT_PUBLIC_CONSULTATION_DURATION_MIN', null),
    // TODO(PM): how the consultation is held (for example "Online video call").
    consultationMode: env('NEXT_PUBLIC_CONSULTATION_MODE'),
    // TODO(Himakanth): blueprint format and turnaround.
    blueprintFormat: env('NEXT_PUBLIC_BLUEPRINT_FORMAT'),
    blueprintTurnaround: env('NEXT_PUBLIC_BLUEPRINT_TURNAROUND'),
    // Calendly event every "Book" button opens (popup, with the plain link as fallback).
    calendlyUrl: calendlyUrl(),
    // TODO(Himakanth): mentorship calls a week, the script's [N]. Unset = the
    // temporary wording in lib/book/script.js (WITHOUT_N); the build warns.
    callsPerWeek: positiveInt('NEXT_PUBLIC_CALLS_PER_WEEK', null),
    // TODO(Irfan): Meta Pixel ID. Unset = no Pixel, no events.
    metaPixelId: digits('NEXT_PUBLIC_META_PIXEL_ID'),
    // Proof links for "Why you should listen to us". YouTube defaults to the
    // channel the home page already links (confirmed by the client, 1 Dec 2026).
    // TODO(Irfan): Google reviews link. Unset = button hidden.
    youtubeUrl: httpsUrl('NEXT_PUBLIC_YOUTUBE_URL') ?? 'https://www.youtube.com/@HIMLIFESCHOOL',
    googleReviewsUrl: httpsUrl('NEXT_PUBLIC_GOOGLE_REVIEWS_URL'),
    // Prashant Jha's video (any YouTube link). Client confirmed there is none for now (1 Dec 2026).
    prashantVideoId: youtubeId('NEXT_PUBLIC_PRASHANT_VIDEO_URL'),
    // TODO(HLS): policy drafts stay hidden until HLS confirms the text.
    policyPublished: flag('NEXT_PUBLIC_POLICY_PUBLISHED', false),
    siteUrl: env('NEXT_PUBLIC_SITE_URL'),
    showTodoMarkers: process.env.NODE_ENV === 'development',
  };
}

/** The Calendly link, only if it really is one (https://calendly.com/...). */
function calendlyUrl() {
  const value = env('NEXT_PUBLIC_CALENDLY_URL');
  if (!value) return null;
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && (u.hostname === 'calendly.com' || u.hostname.endsWith('.calendly.com')) ? u.toString() : null;
  } catch {
    return null;
  }
}

/** A Meta Pixel ID is digits only. */
function digits(name) {
  const value = env(name);
  return value && /^\d{5,20}$/.test(value) ? value : null;
}

/** An https link, or null. */
function httpsUrl(name) {
  const value = env(name);
  if (!value) return null;
  try {
    const u = new URL(value);
    return u.protocol === 'https:' ? u.toString() : null;
  } catch {
    return null;
  }
}

/** The 11-character video id from any YouTube link (watch, youtu.be, shorts, embed), or a bare id. */
export function parseYoutubeId(value) {
  if (!value) return null;
  if (/^[\w-]{11}$/.test(value)) return value;
  try {
    const u = new URL(value);
    const host = u.hostname.replace(/^(www|m)\./, '');
    let id = null;
    if (host === 'youtu.be') id = u.pathname.slice(1);
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      id = u.searchParams.get('v') ?? u.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1] ?? null;
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

function youtubeId(name) {
  return parseYoutubeId(env(name));
}

/** Server-only values. Never pass this object to a client component. */
export function getServerConfig() {
  return {
    // Lead storage. local-json in dev (one process only); redis on the server,
    // with Google Sheets as a background copy when BOOK_SHEETS_URL is set;
    // google-sheets alone works but is slow.
    leadStore: oneOf('LEAD_STORE', ['local-json', 'redis', 'google-sheets'], 'local-json'),
    sheetsUrl: env('BOOK_SHEETS_URL'),
    sheetsSecret: env('BOOK_SHEETS_SECRET'),
    // Vercel Marketplace (Upstash) adds KV_REST_API_*; Upstash itself uses UPSTASH_REDIS_REST_*.
    redisUrl: env('UPSTASH_REDIS_REST_URL') ?? env('KV_REST_API_URL'),
    redisToken: env('UPSTASH_REDIS_REST_TOKEN') ?? env('KV_REST_API_TOKEN'),
    // TODO(PM): email provider and sender. Logged to the console until chosen.
    emailProvider: oneOf('EMAIL_PROVIDER', ['console'], 'console'),
    emailSender: env('EMAIL_SENDER_ADDRESS'),
    // TODO(PM): private intake tool and access list.
    intakeStore: oneOf('INTAKE_STORE', ['stub'], 'stub'),
    ownerAlertEmail: env('OWNER_ALERT_EMAIL'),
    // Optional Calendly personal access token: lets the server look up the booked
    // time and the student's answers, and confirm the booking is real.
    calendlyApiToken: env('CALENDLY_API_TOKEN'),
    tokenSecret: env('BOOK_TOKEN_SECRET'),
    adminToken: env('BOOK_ADMIN_TOKEN'),
    testHooks: flag('BOOK_TEST_HOOKS', false),
    siteUrl: env('NEXT_PUBLIC_SITE_URL'),
  };
}
