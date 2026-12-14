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
import { readFileSync } from 'node:fs';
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

// 5. Every Book button reports a location the booking API accepts (else bookings save as "unknown").
{
  const allowed = JSON.parse(
    readFileSync(new URL('../lib/book/schema.js', import.meta.url), 'utf8')
      .match(/BOOK_LOCATIONS = (\[[^\]]*\])/)[1]
      .replaceAll("'", '"'),
  );
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${BASE}/sip`, { waitUntil: 'domcontentloaded' });
  const locs = await page.$$eval('[data-cta]', (els) => [...new Set(els.map((e) => e.dataset.cta))]);
  const bad = locs.filter((l) => !allowed.includes(l));
  check(bad.length === 0, 'every Book button location is accepted by the booking API', bad.join(','));

  // 7. Hero stats already on screen never drop to 0 while motion loads (first ~3.5s).
  const seen = new Set();
  for (let i = 0; i < 24; i++) {
    seen.add(await page.locator('[data-countup]').first().textContent());
    await page.waitForTimeout(150);
  }
  check([...seen].every((t) => t === '30'), 'on-screen hero stat does not reset to 0', [...seen].join(' '));

  // 6. Once motion has loaded, content below the fold stays in the accessibility tree and focusable.
  const vis = await page.evaluate(() => getComputedStyle(document.querySelector('#s7 .v3-panel')).visibility);
  check(vis === 'visible', 'below-the-fold content is not visibility:hidden', vis);


  // 8. The hero chip is not inside the masked photo columns (which fade it).
  const masked = await page.evaluate(() => Boolean(document.querySelector('.v3-hero-chip').closest('.v3-cols')));
  check(!masked, 'hero chip sits outside the faded photo columns');

  // 9. Problem cards zig-zag on wide screens after they have been revealed.
  await page.locator('.v3-problems').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  const [a, b] = await page.$$eval('.v3-problem-slot', (els) => els.slice(0, 2).map((e) => e.getBoundingClientRect().top));
  check(b - a > 30, 'problem cards zig-zag at 1440px', `${Math.round(b - a)}px`);

  // 10. Day chips: with Calendly, tapping one opens Calendly on that day; without it, there are no chips.
  const hasCalendly = (await page.locator('[data-cta="hero"]').getAttribute('href')).includes('calendly.com');
  if (hasCalendly) {
    // Calendly's own pages are stubbed; the widget may already be loaded (fetched on idle).
    await page.route('https://calendly.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'ok' }));
    await page.locator('#s3').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    await page.locator('.v3-day').nth(1).click();
    // Either the popup opens (iframe) or the page goes to Calendly: both must carry the day.
    const dated = /calendly\.com.*[?&]date=\d{4}-\d{2}-\d{2}/;
    const opened = await page
      .waitForFunction(
        (re) => new RegExp(re).test(location.href) || [...document.querySelectorAll('iframe')].some((f) => new RegExp(re).test(f.src)),
        dated.source,
        { timeout: 8000 },
      )
      .then(() => true, () => false)
      .catch(() => dated.test(page.url()));
    check(opened || dated.test(page.url()), 'tapping a day opens Calendly on that day', page.url());
  } else {
    const chips = await page.locator('.v3-day').count();
    check(chips === 0, 'no day chips when no Calendly link is set', String(chips));
  }
  await page.close();
}

await browser.close();
console.log(failures ? `\n${failures} check(s) failed` : '\nAll /sip v3 checks passed.');
process.exit(failures ? 1 : 0);
