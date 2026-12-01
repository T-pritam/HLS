'use client';

import { useEffect, useRef, useState } from 'react';
import { calendlyLink, openCalendly, pixel, setBookingLocation } from './client';
import { WHATSAPP_URL } from '@/lib/book/script';

/**
 * Every "Book" button. Opens the Calendly popup; its href is the plain
 * Calendly link (with the page's UTMs once the page has loaded), so booking
 * still works without JavaScript. With no Calendly link configured it opens
 * the WhatsApp chat instead, so the button is never dead.
 */
export default function BookButton({ id, calendlyUrl, location, className = '', children, tabIndex }) {
  const [href, setHref] = useState(calendlyUrl ?? WHATSAPP_URL);
  const [busy, setBusy] = useState(false);
  // A second tap while Calendly is still loading must not open it (or count) twice.
  const opening = useRef(false);

  useEffect(() => {
    if (calendlyUrl) setHref(calendlyLink(calendlyUrl));
  }, [calendlyUrl]);

  async function onClick(e) {
    if (!calendlyUrl) {
      pixel('trackCustom', 'BookCallClick', { location });
      return;
    }
    // Let new-tab / new-window clicks through untouched.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      pixel('trackCustom', 'BookCallClick', { location });
      return;
    }
    e.preventDefault();
    if (opening.current) return;
    opening.current = true;
    pixel('trackCustom', 'BookCallClick', { location });
    setBookingLocation(location);
    setBusy(true);
    try {
      await openCalendly(calendlyUrl);
    } finally {
      opening.current = false;
      setBusy(false);
    }
  }

  return (
    <a
      id={id}
      href={href}
      onClick={onClick}
      className={className}
      aria-busy={busy || undefined}
      tabIndex={tabIndex}
      data-cta={location}
      {...(calendlyUrl ? {} : { target: '_blank', rel: 'noopener' })}
    >
      {children}
    </a>
  );
}
