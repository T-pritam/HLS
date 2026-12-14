'use client';

import { useEffect, useState } from 'react';
import BookButton from '../BookButton';
import { openCalendly, pixel, setBookingLocation } from '../client';
import { BOOKING } from '@/lib/book/sip-extras.mjs';
import { CTA_LABEL } from '@/lib/book/script';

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
 * S3's booking card, in the style of a slot picker: the next seven days as
 * chips. Tapping one opens Calendly on that day; the times shown there are
 * the real free slots. Days are built in the browser (the visitor's own
 * date), so the server renders empty chips first. With no Calendly link the
 * booking goes to WhatsApp, so there are no chips to pick, only the button.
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

  if (!calendlyUrl) {
    return (
      <div className="v3-booking" data-reveal>
        <BookButton calendlyUrl={null} location={LOCATION} className="v3-btn v3-btn-block">
          {CTA_LABEL}
        </BookButton>
      </div>
    );
  }

  return (
    <div className="v3-booking" data-reveal>
      <p className="v3-booking-title">{BOOKING.title}</p>
      <p className="v3-booking-note">{BOOKING.note}</p>
      <div className="v3-days" role="group" aria-label={BOOKING.title}>
        {(days.length ? days : Array.from({ length: 7 }, (_, i) => ({ key: i, i }))).map((d) => (
          <button
            key={d.key}
            type="button"
            className={`v3-day ${picked === d.key ? 'is-on' : ''}`}
            aria-pressed={picked === d.key}
            disabled={!d.wd}
            aria-busy={(busy && picked === d.key) || undefined}
            onClick={() => pick(d.key)}
          >
            {d.wd && (
              <>
                <span className="v3-day-wd">{d.i === 0 ? BOOKING.today : d.i === 1 ? BOOKING.tomorrow : d.wd}</span>
                <span className="v3-day-num">{d.day}</span>
                <span className="v3-day-mon">{d.mon}</span>
              </>
            )}
          </button>
        ))}
      </div>
      <BookButton
        calendlyUrl={calendlyForDay(calendlyUrl, typeof picked === 'string' ? picked : null)}
        location={LOCATION}
        className="v3-btn v3-btn-block"
      >
        {CTA_LABEL}
      </BookButton>
    </div>
  );
}
