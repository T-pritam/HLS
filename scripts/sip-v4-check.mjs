/**
 * Browser checks for /sip v4 (Playwright). Run against a production build:
 *
 *   npx next build && npx next start -p 3311
 *   BASE_URL=http://localhost:3311 node scripts/sip-v4-check.mjs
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

// 1. Phones: no sideways scroll, nothing wider than the screen, and the dock
//    stays away on load and appears once the hero's button has scrolled away.
for (const width of [360, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 760 }, isMobile: true, hasTouch: true });
  await page.goto(`${BASE}/sip`, { waitUntil: 'networkidle' });
  const r = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    iw: window.innerWidth,
    dock: document.querySelector('.v4-dock').classList.contains('is-shown'),
    wide: [...document.querySelectorAll('main .v4-ticket, main .v4-takeaway, main .v4-quotes, main .v4-stage, main .v4-glass, main .v4-pen')]
      .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1)
      .map((el) => el.className),
  }));
  check(r.sw <= r.iw, `no sideways scroll at ${width}px`, `${r.sw} vs ${r.iw}`);
  check(r.wide.length === 0, `cards fit the screen at ${width}px`, r.wide.join(', '));
  check(!r.dock, `dock hidden on load at ${width}px`);
  await page.evaluate(() => window.scrollTo(0, document.getElementById('s1').offsetTop + 300));
  await page.waitForTimeout(500);
  const shown = await page.evaluate(() => document.querySelector('.v4-dock').classList.contains('is-shown'));
  check(shown, `dock shows after the hero at ${width}px`);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/v4-${width}.png`, fullPage: true });
  await page.close();
}

// 2. Desktop: links, the checklist, word spacing, quotes, and the scroll effects.
{
  // Tall enough that the hero stats are on screen at load.
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  await page.goto(`${BASE}/sip`, { waitUntil: 'networkidle' });
  const hrefs = await page.$$eval('[data-cta]', (els) => els.map((e) => e.getAttribute('href') || ''));
  check(hrefs.length >= 7 && hrefs.every((h) => /^https:\/\//.test(h)), `all ${hrefs.length} Book buttons have a link`);

  // Headline words animate one by one but still read as words.
  const h1 = await page.locator('#hero-title').innerText();
  check(/^If nothing changes, your next result will look exactly like your last one\.$/.test(h1.replace(/\s+/g, ' ').trim()), 'hero headline keeps its spaces', h1);

  // Hero stats already on screen never drop to 0 while motion loads.
  const seen = new Set();
  for (let i = 0; i < 20; i++) {
    seen.add(await page.locator('[data-countup]').first().textContent());
    await page.waitForTimeout(150);
  }
  check([...seen].every((t) => t === '30'), 'on-screen hero stat does not reset to 0', [...seen].join(' '));

  // Checklist: tick two lines, the counter says 2.
  await page.locator('.v4-check-row').nth(0).click();
  await page.locator('.v4-check-row').nth(2).click();
  const count = await page.locator('.v4-check-count strong').textContent();
  check(count === '2', 'ticking two checklist lines shows 2', count);

  // The EMT steps light up once the line has filled.
  await page.locator('.v4-steps').scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 500));
  await page.waitForTimeout(1500);
  const lit = await page.locator('.v4-step.is-lit').count();
  check(lit === 4, 'all four EMT steps light up after scrolling past', String(lit));

  // Stories: one quote at a time; Next moves on.
  await page.locator('.v4-quotes').scrollIntoViewIfNeeded();
  const before = await page.locator('.v4-quote.is-active blockquote').textContent();
  await page.getByRole('button', { name: 'Next story' }).click();
  await page.waitForTimeout(300);
  const after = await page.locator('.v4-quote.is-active blockquote').textContent();
  const active = await page.locator('.v4-quote.is-active').count();
  check(active === 1 && before !== after, 'Next story shows the next quote, one at a time');
  const live = await page.locator('.v4-quote-stage').getAttribute('aria-live');
  check(live === 'polite', 'a story changed by hand is announced to screen readers', String(live));
  const pause = page.getByRole('button', { name: 'Pause stories' });
  const hasPause = (await pause.count()) === 1;
  if (hasPause) {
    await pause.click();
    await page.mouse.move(5, 5); // off the card, so hover no longer pauses it
    await page.waitForTimeout(300);
  }
  const stillPlaying = await page.locator('.v4-quotes.is-playing').count();
  check(hasPause && stillPlaying === 0, 'the Pause button stops the stories autoplay');

  // The old price gets struck through once it scrolls into view.
  await page.locator('#s5').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2200);
  const strike = await page.$eval('[data-strike]', (el) => getComputedStyle(el).getPropertyValue('--strike').trim());
  check(Number(strike) === 1, 'the ₹10,000 strike-through draws in', strike);

  // Content below the fold stays visible to assistive tech once motion has loaded.
  const vis = await page.evaluate(() => getComputedStyle(document.querySelector('#s7 .v4-fork-new')).visibility);
  check(vis === 'visible', 'below-the-fold content is not visibility:hidden', vis);
  await page.locator('#s7 .v4-fork').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  const inlineOpacity = await page.$eval('#s7 .v4-fork-same', (el) => el.style.opacity);
  check(inlineOpacity === '', 'revealed cards keep no inline opacity (CSS hover fades still work)', inlineOpacity);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/v4-1440.png`, fullPage: true });
  await page.close();
}

// 3. Without JavaScript every section title is visible (nothing waits for GSAP).
{
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/sip`, { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  const hidden = await page.$$eval('main h1, main h2', (els) => els.filter((e) => Number(getComputedStyle(e).opacity) < 1 || e.getBoundingClientRect().height === 0).map((e) => e.textContent));
  check(hidden.length === 0, 'all titles visible without JavaScript', hidden.join(' | '));
  const quotes = await page.$$eval('.v4-quote', (els) => els.filter((e) => getComputedStyle(e).visibility === 'visible' && Number(getComputedStyle(e).opacity) === 1).length);
  const total = await page.locator('.v4-quote').count();
  check(quotes === total, 'every student story is readable without JavaScript', `${quotes} of ${total}`);
  await ctx.close();
}

// 4. Reduced motion: no entrance animations, no autoplaying stories.
{
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/sip`, { waitUntil: 'networkidle' });
  const names = await page.$$eval('.v4-h1 .v4-w > span, .v4-frame, .v4-glass', (els) => els.map((e) => getComputedStyle(e).animationName));
  check(names.every((n) => n === 'none'), 'hero animations off under reduced motion', [...new Set(names)].join(','));
  await page.locator('.v4-quotes').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const playing = await page.locator('.v4-quotes.is-playing').count();
  check(playing === 0, 'stories do not autoplay under reduced motion');
  await ctx.close();
}

// 5. Every Book button reports a location the booking API accepts (else bookings save as "unknown"),
//    and the day strip opens Calendly on the chosen day (no strip without Calendly).
{
  const allowed = JSON.parse(
    readFileSync(new URL('../lib/book/schema.js', import.meta.url), 'utf8')
      .match(/BOOK_LOCATIONS = (\[[^\]]*\])/)[1]
      .replaceAll("'", '"'),
  );
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${BASE}/sip`, { waitUntil: 'networkidle' });
  const locs = await page.$$eval('[data-cta]', (els) => [...new Set(els.map((e) => e.dataset.cta))]);
  const bad = locs.filter((l) => !allowed.includes(l));
  check(bad.length === 0, 'every Book button location is accepted by the booking API', bad.join(','));

  const hasCalendly = (await page.locator('[data-cta="hero"]').getAttribute('href')).includes('calendly.com');
  if (hasCalendly) {
    // Calendly's own pages are stubbed; the widget may already be loaded (fetched on idle).
    await page.route('https://calendly.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'ok' }));
    await page.locator('#s3').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    await page.locator('.v4-day').nth(1).click();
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
    const chips = await page.locator('.v4-day').count();
    check(chips === 0, 'no day chips when no Calendly link is set', String(chips));
  }
  await page.close();
}

await browser.close();
console.log(failures ? `\n${failures} check(s) failed` : '\nAll /sip v4 checks passed.');
process.exit(failures ? 1 : 0);
