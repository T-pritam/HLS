/**
 * Browser checks for /sip (Playwright), including the DESIGN.md rules that
 * can be measured. Run against a production build:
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
    wide: [...document.querySelectorAll('main .v4-ticket, main .v4-reviews, main .v4-slip, main .v4-hero-photo, main .v4-split-photo, main .v4-know-photo, main .v4-price')]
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

// 2. Desktop: links, the checklist, the steps, the reviews, and DESIGN.md's rules.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  await page.goto(`${BASE}/sip`, { waitUntil: 'networkidle' });
  const hrefs = await page.$$eval('[data-cta]', (els) => els.map((e) => e.getAttribute('href') || ''));
  check(hrefs.length >= 7 && hrefs.every((h) => /^https:\/\//.test(h)), `all ${hrefs.length} Book buttons have a link`);

  const h1 = await page.locator('#hero-title').innerText();
  check(/^If nothing changes, your next result will look exactly like your last one\.$/.test(h1.replace(/\s+/g, ' ').trim()), 'hero headline reads as one sentence', h1);

  // DESIGN.md §6: only the red pen moves by itself, once, and ends drawn.
  await page.waitForTimeout(300);
  const running = await page.evaluate(() =>
    document.getAnimations().filter((a) => a.animationName).map((a) => `${a.effect.target.closest('svg')?.getAttribute('class') ?? a.effect.target.className}:${a.animationName}`),
  );
  check(running.length === 1 && running[0].startsWith('v4-pen:'), 'only the hero pen animates on load', running.join(', '));
  await page.waitForTimeout(1500);
  const pen = await page.$eval('.v4-pen path', (el) => getComputedStyle(el).strokeDashoffset);
  check(parseFloat(pen) === 0, 'the pen circle ends fully drawn', pen);

  // DESIGN.md §4: one family, no italic, no all-caps, one shadow on two objects, left-aligned headings.
  const style = await page.evaluate(() => {
    const els = [...document.querySelectorAll('.v4 *')].filter((e) => e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
    const fams = new Set(els.filter((e) => !e.closest('footer')).map((e) => getComputedStyle(e).fontFamily.split(',')[0].trim()));
    const italic = els.filter((e) => getComputedStyle(e).fontStyle === 'italic').map((e) => e.textContent.slice(0, 30));
    const caps = els.filter((e) => getComputedStyle(e).textTransform === 'uppercase').map((e) => e.textContent.slice(0, 30));
    const shadows = [...document.querySelectorAll('.v4 *')].filter((e) => getComputedStyle(e).boxShadow !== 'none').map((e) => e.className);
    const centred = [...document.querySelectorAll('main h1, main h2, main h3')].filter((e) => getComputedStyle(e).textAlign === 'center').map((e) => e.textContent);
    const arrows = [...document.querySelectorAll('main a, main button')].filter((e) => /[→›»]/.test(e.textContent)).map((e) => e.textContent);
    return { fams: [...fams], italic, caps, shadows, centred, arrows };
  });
  check(style.fams.length === 1 && /Jakarta/.test(style.fams[0]), 'one typeface on the page', style.fams.join(' | '));
  check(style.italic.length === 0, 'no italic text', style.italic.join(' | '));
  check(style.caps.length === 0, 'no all-caps labels', style.caps.join(' | '));
  check(style.shadows.every((c) => /v4-ticket|v4-dock-inner/.test(c)), 'shadows only on the ticket and the dock', style.shadows.join(', '));
  check(style.centred.length === 0, 'headings are left-aligned', style.centred.join(' | '));
  check(style.arrows.length === 0, 'no arrows on buttons', style.arrows.join(' | '));

  // Only the five chosen photos: no collage, no stock faces next to names.
  const imgs = await page.$$eval('main img', (els) => els.map((e) => e.getAttribute('src')));
  check(imgs.length === 5 && imgs.every((s) => /^\/book\/sip\/(h-main|s-think|s-writing|s-mentor|himakanth)-/.test(s)), 'only the five chosen photos', imgs.join(', '));

  // Checklist: tick two lines, the counter says 2.
  await page.locator('.v4-tick').nth(0).click();
  await page.locator('.v4-tick').nth(2).click();
  const count = await page.locator('.v4-check-count strong').textContent();
  const pressed = await page.locator('.v4-tick[aria-pressed="true"]').count();
  check(count === '2' && pressed === 2, 'ticking two lines shows 2', `${count}, ${pressed} pressed`);

  // The EMT steps light up once the line has filled.
  await page.locator('.v4-steps').scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 500));
  await page.waitForTimeout(800);
  const lit = await page.locator('.v4-step.is-lit').count();
  check(lit === 4, 'all four EMT steps light up after scrolling past', String(lit));

  // Stories: a row of review cards; the arrow moves the row along.
  await page.locator('.v4-reviews').scrollIntoViewIfNeeded();
  const startLeft = await page.$eval('.v4-review-row', (el) => el.scrollLeft);
  const back = await page.getByRole('button', { name: 'Previous stories' }).isDisabled();
  await page.getByRole('button', { name: 'More stories' }).click();
  await page.waitForTimeout(800);
  const movedLeft = await page.$eval('.v4-review-row', (el) => el.scrollLeft);
  check(back && movedLeft > startLeft + 100, 'the stories arrow moves the review row along', `${startLeft} -> ${movedLeft}`);

  // The final choice reads in full.
  const vis = await page.evaluate(() => getComputedStyle(document.querySelector('#s7 .v4-fork-new')).visibility);
  check(vis === 'visible', 'the closing choice is visible', vis);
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
  const quotes = await page.$$eval('.v4-review', (els) => els.filter((e) => getComputedStyle(e).visibility === 'visible' && Number(getComputedStyle(e).opacity) === 1).length);
  check(quotes === 6, 'every student story is readable without JavaScript', `${quotes} of 6`);
  await ctx.close();
}

// 4. Reduced motion: nothing moves; the pen circle is simply drawn; every EMT step shows lit.
{
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/sip`, { waitUntil: 'networkidle' });
  const pen = await page.$eval('.v4-pen path', (el) => ({ name: getComputedStyle(el).animationName, off: getComputedStyle(el).strokeDashoffset }));
  check(pen.name === 'none' && parseFloat(pen.off) === 0, 'pen circle drawn with no animation under reduced motion', `${pen.name} ${pen.off}`);
  const lit = await page.$eval('.v4-steps', (el) => el.hasAttribute('style'));
  check(!lit, 'EMT steps are not scroll-driven under reduced motion');
  await page.locator('.v4-reviews').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  const left = await page.$eval('.v4-review-row', (el) => el.scrollLeft);
  check(left === 0, 'stories never move on their own', String(left));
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
console.log(failures ? `\n${failures} check(s) failed` : '\nAll /sip checks passed.');
process.exit(failures ? 1 : 0);
