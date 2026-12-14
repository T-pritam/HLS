'use client';

import { useEffect, useState } from 'react';
import BookButton from '../BookButton';
import { openCalendly, pixel, setBookingLocation } from '../client';
import { BOOKING } from '@/lib/book/sip-extras.mjs';
import { CTA_LABEL, HERO } from '@/lib/book/script';

const WEEKDAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** The Calendly link opened on a given day (Calendly reads month= and date=). */
export function calendlyForDay(base, day) {
  if (!base || !day) return base;
  const url = new URL(base);
  url.searchParams.set('month', day.slice(0, 7));
  url.searchParams.set('date', day);
  return url.toString();
}

/**
 * S3's booking ticket: the next seven days as a swipeable strip of chips,
 * then a perforated stub with the offer and the Book button. Tapping a day
 * opens Calendly on that day; the times shown there are the real free
 * slots. Days are built in the browser (the visitor's own date), so the strip
 * fills in once the page is running. With no Calendly link the booking goes
 * to WhatsApp, so there are no days to pick, only the button.
 */
const LOCATION = 's3';

export default function BookingCard({ calendlyUrl }) {
  const [days, setDays] = useState([]);
  const [picked, setPicked] = useState(null);
  const [busy, setBusy] = useState(false);

  async function pick(key) {
    setPicked(key);
    if (busy) return;
    pixel('trackCustom', 'BookCallClick', { location: LOCATION });
    setBookingLocation(LOCATION);
    setBusy(true);
    try {
      await openCalendly(calendlyForDay(calendlyUrl, key));
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    const today = new Date();
    setDays(
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
        return { key: iso(d), wd: WEEKDAY[d.getDay()], day: d.getDate(), mon: MONTH[d.getMonth()], i };
      }),
    );
  }, []);

  const stub = (
    <div className="v4-ticket-stub">
      <p className="v4-ticket-price">
        <s>
          <span className="sr-only">Was </span>
          {HERO.oldPrice}
        </s>
        <strong>{HERO.offerNote}</strong>
      </p>
      <BookButton
        calendlyUrl={calendlyUrl ? calendlyForDay(calendlyUrl, typeof picked === 'string' ? picked : null) : null}
        location={LOCATION}
        className="v4-btn v4-btn-block"
      >
        {CTA_LABEL}
      </BookButton>
    </div>
  );

  // No Calendly link: booking goes to WhatsApp, so there are no days to pick.
  if (!calendlyUrl) {
    return (
      <div className="v4-ticket" data-reveal>
        <p className="v4-ticket-title">{HERO.offer}</p>
        <span className="v4-ticket-perf" aria-hidden="true" />
        {stub}
      </div>
    );
  }

  return (
    <div className="v4-ticket" data-reveal>
      <p className="v4-ticket-title">{BOOKING.title}</p>
      <p className="v4-ticket-note">{BOOKING.note}</p>
      <div className="v4-days" role="group" aria-label={BOOKING.title}>
        {days.map((d) => (
          <button
            key={d.key}
            type="button"
            className={`v4-day ${picked === d.key ? 'is-on' : ''}`}
            aria-pressed={picked === d.key}
            aria-busy={(busy && picked === d.key) || undefined}
            onClick={() => pick(d.key)}
          >
            <span className="v4-day-wd">{d.i === 0 ? BOOKING.today : d.i === 1 ? BOOKING.tomorrow : d.wd}</span>
            <span className="v4-day-num">{d.day}</span>
            <span className="v4-day-mon">{d.mon}</span>
          </button>
        ))}
      </div>
      <span className="v4-ticket-perf" aria-hidden="true" />
      {stub}
    </div>
  );
}
