/**
 * Browser checks for /sip v3 (Playwright). Run against a production build:
 *
 *   npx next build && npx next start -p 3311
 *   BASE_URL=http://localhost:3311 node scripts/sip-v3-check.mjs
 *
 * Playwright is not a project dependency: set PLAYWRIGHT_DIR to a folder
 * whose node_modules has it (default: ~/projects/ImageDrive).
 * Screenshots go to SHOT_DIR when it is set.
 */
import { createRequire } from 'node:module';
import { homedir } from 'node:os';

const BASE = process.env.BASE_URL ?? 'http://localhost:3311';
const require = createRequire(`${process.env.PLAYWRIGHT_DIR ?? `${homedir()}/projects/ImageDrive`}/node_modules/`);
const { chromium } = require('playwright');
const SHOTS = process.env.SHOT_DIR;

let failures = 0;
const check = (ok, label, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? `  (${detail})` : ''}`);
};

const browser = await chromium.launch();

// 1. No sideways scroll on small phones; the floating bar never covers the hero button on load.
for (const width of [360, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 760 }, isMobile: true, hasTouch: true });
  await page.goto(`${BASE}/sip`, { waitUntil: 'networkidle' });
  const r = await page.evaluate(() => {
    const hero = document.getElementById('hero-cta').getBoundingClientRect();
    const book = document.querySelector('.v3-float-book');
    return {
      sw: document.documentElement.scrollWidth,
      iw: window.innerWidth,
      heroOnScreen: hero.bottom <= window.innerHeight + 400,
      floatShown: book.classList.contains('is-shown'),
    };
  });
  check(r.sw <= r.iw, `no sideways scroll at ${width}px`, `${r.sw} vs ${r.iw}`);
  check(!r.floatShown, `floating Book hidden on load at ${width}px`);
  // Scroll down: the floating Book appears once the hero button is gone.
  await page.evaluate(() => window.scrollTo(0, document.getElementById('s1').offsetTop + 300));
  await page.waitForTimeout(400);
  const shown = await page.evaluate(() => document.querySelector('.v3-float-wa').classList.contains('is-shown'));
  check(shown, `floating WhatsApp shows after the hero at ${width}px`);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/v3-${width}.png`, fullPage: true });
  await page.close();
}

// 2. Every Book button has somewhere to go (Calendly, or WhatsApp when no Calendly link is set).
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${BASE}/sip`, { waitUntil: 'networkidle' });
  const hrefs = await page.$$eval('[data-cta]', (els) => els.map((e) => e.getAttribute('href') || ''));
  check(hrefs.length >= 7 && hrefs.every((h) => /^https:\/\//.test(h)), `all ${hrefs.length} Book buttons have a link`);

  // Booking card: picking a day puts that date on the Calendly link (only when Calendly is configured).
  await page.locator('#s3').scrollIntoViewIfNeeded();
  const day = page.locator('.v3-day').nth(2);
  await day.click();
  const pressed = await day.getAttribute('aria-pressed');
  // The link is updated just after the re-render.
  await page
    .waitForFunction(() => /[?&]date=/.test(document.querySelector('[data-cta="s3-booking"]').href), null, { timeout: 2000 })
    .catch(() => {});
  const bookHref = await page.locator('[data-cta="s3-booking"]').getAttribute('href');
  check(pressed === 'true', 'a day chip can be picked');
  if (bookHref.includes('calendly.com')) check(/[?&]date=\d{4}-\d{2}-\d{2}/.test(bookHref), 'picked day is on the Calendly link', bookHref);
  else console.log('NOTE  no Calendly link configured: booking card opens WhatsApp');

  // Problem cards tick and count.
  await page.locator('.v3-problem').nth(0).click();
  await page.locator('.v3-problem').nth(2).click();
  const count = await page.locator('.v3-tickcount strong').textContent();
  check(count === '2', 'ticking two problem cards shows 2', count);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/v3-1440.png`, fullPage: true });
  await page.close();
}

// 3. Without JavaScript every section title is visible (nothing waits for GSAP).
{
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/sip`, { waitUntil: 'load' });
  const hidden = await page.$$eval('main h1, main h2', (els) => els.filter((e) => Number(getComputedStyle(e).opacity) < 1 || e.getBoundingClientRect().height === 0).map((e) => e.textContent));
  check(hidden.length === 0, 'all titles visible without JavaScript', hidden.join(' | '));
  await ctx.close();
}

// 4. Reduced motion: the marquees stand still.
{
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/sip`, { waitUntil: 'networkidle' });
  const names = await page.$$eval('.v3-marquee-track, .v3-col-track', (els) => els.map((e) => getComputedStyle(e).animationName));
  check(names.every((n) => n === 'none'), 'marquees off under reduced motion', names.join(','));
  await ctx.close();
}

await browser.close();
console.log(failures ? `\n${failures} check(s) failed` : '\nAll /sip v3 checks passed.');
process.exit(failures ? 1 : 0);
