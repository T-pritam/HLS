'use client';

/**
 * Browser helpers for /sip: Meta Pixel events, campaign (UTM) values, and the
 * Calendly widget, which is fetched only on idle or on the first "Book" tap.
 */

const CALENDLY_JS = 'https://assets.calendly.com/assets/external/widget.js';
const CALENDLY_CSS = 'https://assets.calendly.com/assets/external/widget.css';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
// Calendly's widget option names for the same values.
const UTM_OPTION = {
  utm_source: 'utmSource',
  utm_medium: 'utmMedium',
  utm_campaign: 'utmCampaign',
  utm_content: 'utmContent',
  utm_term: 'utmTerm',
};

/** Meta Pixel. A no-op when the Pixel is not on the page (no ID set, or blocked). */
export function pixel(kind, event, params, options) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  try {
    if (options) window.fbq(kind, event, params ?? {}, options);
    else window.fbq(kind, event, params ?? {});
  } catch {
    // Tracking must never break the page.
  }
}

/** The campaign values from the page address: { utm_source: '…', … }, only those present. */
export function readUtm() {
  if (typeof window === 'undefined') return {};
  const q = new URLSearchParams(window.location.search);
  const out = {};
  for (const k of UTM_KEYS) {
    const v = q.get(k)?.trim();
    if (v) out[k] = v.slice(0, 160);
  }
  return out;
}

/** Where the visit came from, for the lead record. */
export function readSource() {
  const utm = readUtm();
  const q = typeof window === 'undefined' ? new URLSearchParams() : new URLSearchParams(window.location.search);
  return {
    src: q.get('src')?.slice(0, 60) || null,
    utmSource: utm.utm_source ?? null,
    utmMedium: utm.utm_medium ?? null,
    utmCampaign: utm.utm_campaign ?? null,
    utmContent: utm.utm_content ?? null,
    utmTerm: utm.utm_term ?? null,
    referrer: typeof document !== 'undefined' && document.referrer ? document.referrer.slice(0, 300) : null,
  };
}

/** The Calendly link with the campaign values and without Calendly's cookie banner (it covers half the calendar on a phone). */
export function calendlyLink(base) {
  const url = new URL(base);
  url.searchParams.set('hide_gdpr_banner', '1');
  for (const [k, v] of Object.entries(readUtm())) url.searchParams.set(k, v);
  return url.toString();
}

let loading = null;

/** Loads Calendly's widget once. Resolves true when window.Calendly is ready. */
export function loadCalendly() {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Calendly) return Promise.resolve(true);
  if (!loading) {
    loading = new Promise((resolve) => {
      if (!document.querySelector(`link[href="${CALENDLY_CSS}"]`)) {
        const css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = CALENDLY_CSS;
        document.head.appendChild(css);
      }
      const s = document.createElement('script');
      s.src = CALENDLY_JS;
      s.async = true;
      s.onload = () => resolve(Boolean(window.Calendly));
      s.onerror = () => {
        s.remove();
        loading = null;
        resolve(false);
      };
      document.head.appendChild(s);
    });
  }
  return loading;
}

/** Fetches the widget when the browser is idle, so the first tap opens it at once. */
export function preloadCalendlyWhenIdle() {
  if (typeof window === 'undefined') return () => {};
  const run = () => loadCalendly();
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(run, { timeout: 5000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(run, 3500);
  return () => window.clearTimeout(id);
}

/** Which button opened the booking: the Calendly "booked" message does not say. */
let bookingLocation = null;
export function setBookingLocation(location) {
  bookingLocation = location;
}
export function getBookingLocation() {
  return bookingLocation;
}

/**
 * Opens the Calendly popup. Falls back to the plain Calendly page when the
 * widget cannot load in time (blocked, offline, an in-app browser quirk).
 */
export async function openCalendly(base) {
  const link = calendlyLink(base);
  const ok = await Promise.race([loadCalendly(), new Promise((r) => setTimeout(() => r(false), 6000))]);
  if (ok && window.Calendly?.initPopupWidget) {
    const utm = Object.fromEntries(Object.entries(readUtm()).map(([k, v]) => [UTM_OPTION[k], v]));
    const url = new URL(base);
    url.searchParams.set('hide_gdpr_banner', '1');
    window.Calendly.initPopupWidget({ url: url.toString(), utm });
    return true;
  }
  window.location.href = link;
  return false;
}
