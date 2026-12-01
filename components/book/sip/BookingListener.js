'use client';

import { useEffect } from 'react';
import { getBookingLocation, pixel, preloadCalendlyWhenIdle, readSource } from './client';

const SEEN_KEY = 'hls.sip.booked';
const CALENDLY_ORIGIN = /^https:\/\/([a-z0-9-]+\.)*calendly\.com$/;

function seen(inviteeUri) {
  try {
    const list = JSON.parse(sessionStorage.getItem(SEEN_KEY) || '[]');
    if (list.includes(inviteeUri)) return true;
    sessionStorage.setItem(SEEN_KEY, JSON.stringify([...list, inviteeUri].slice(-10)));
  } catch {
    // Private mode without storage: the in-memory set below still dedupes.
  }
  return false;
}

const fired = new Set();

/**
 * Mounted once on /sip. Fetches Calendly on idle, and when Calendly reports a
 * booking it fires the Pixel's Schedule event (once per booking) and saves
 * the booking on our server (Redis, copied to the Google Sheet).
 */
export default function BookingListener() {
  useEffect(() => preloadCalendlyWhenIdle(), []);

  useEffect(() => {
    function onMessage(e) {
      if (!CALENDLY_ORIGIN.test(e.origin)) return;
      if (e.data?.event !== 'calendly.event_scheduled') return;
      const eventUri = e.data.payload?.event?.uri;
      const inviteeUri = e.data.payload?.invitee?.uri;
      if (typeof inviteeUri !== 'string' || typeof eventUri !== 'string') return;
      if (fired.has(inviteeUri) || seen(inviteeUri)) return;
      fired.add(inviteeUri);

      const location = getBookingLocation() ?? 'unknown';
      // The invitee id doubles as the event ID, so a later server-side
      // Conversions API event for the same booking is counted once.
      const eventID = inviteeUri.split('/').pop();
      pixel('track', 'Schedule', { location }, { eventID });

      fetch('/api/book/booked', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventUri, inviteeUri, location, source: readSource() }),
        keepalive: true,
      }).catch(() => {
        // Calendly has the booking either way.
      });
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return null;
}
