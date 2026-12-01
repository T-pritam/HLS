import { PHASE_PRODUCTION_BUILD } from 'next/constants.js';
import nextEnv from '@next/env';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ['127.0.0.1', 'localhost'],
  // `next build` lints only the booking (/sip) code. The story page is left as shipped.
  eslint: {
    dirs: ['app/(book)', 'app/api', 'components/book', 'lib/book', 'scripts'],
  },
  async redirects() {
    return [
      // The story used to live at /story; it is the home page now.
      { source: '/story', destination: '/', permanent: true },
      // The booking page moved from /book to /sip. Kept temporary until the move is final.
      { source: '/book', destination: '/sip', permanent: false },
      { source: '/book/:page(intake|privacy|terms|contact)', destination: '/sip/:page', permanent: false },
      // The old A/B/C variants are gone; /sip?v=b and /sip?v=c simply show /sip.
      { source: '/sip/v/:variant', destination: '/sip', permanent: false },
    ];
  },
};

/**
 * The script's "[N] calls a week" never goes live as "[N]": while
 * NEXT_PUBLIC_CALLS_PER_WEEK is unset the page uses temporary wording
 * (lib/book/script.js, WITHOUT_N), and the build says so.
 */
function checkLaunchValues() {
  nextEnv.loadEnvConfig(process.cwd());
  const n = Number(process.env.NEXT_PUBLIC_CALLS_PER_WEEK);
  if (!process.env.SIP_LAUNCH_WARNED && (!Number.isInteger(n) || n <= 0)) {
    console.warn(
      '  ⚠ /sip launch check: NEXT_PUBLIC_CALLS_PER_WEEK is not set: the page says "a few" / "a limited number of" calls a week instead of the number.',
    );
  }
}

/** Launch values that do not stop the build but should be set before ads run (handoff section 7). */
function warnLaunchValues() {
  // Build workers load this file again; say it once.
  if (process.env.SIP_LAUNCH_WARNED) return;
  process.env.SIP_LAUNCH_WARNED = '1';
  const missing = [
    ['NEXT_PUBLIC_CALENDLY_URL', 'Book buttons open WhatsApp instead of Calendly'],
    ['NEXT_PUBLIC_META_PIXEL_ID', 'no Meta Pixel, no PageView/BookCallClick/Contact/Schedule events'],
    ['NEXT_PUBLIC_GOOGLE_REVIEWS_URL', 'the "Google reviews" button is hidden'],
    ['CALENDLY_API_TOKEN', 'bookings reach the Google Sheet without the student\'s details, marked "Not verified"'],
  ].filter(([name]) => !process.env[name]?.trim());
  for (const [name, effect] of missing) console.warn(`  ⚠ /sip launch check: ${name} is not set: ${effect}.`);
}

export default function config(phase) {
  if (phase === PHASE_PRODUCTION_BUILD) {
    checkLaunchValues();
    warnLaunchValues();
  }
  return nextConfig;
}
