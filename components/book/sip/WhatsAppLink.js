'use client';

import { pixel } from './client';
import { WHATSAPP_URL } from '@/lib/book/script';

/** Any link that opens the WhatsApp chat with the pre-filled message. Fires the Pixel's Contact event. */
export default function WhatsAppLink({ location, className = '', children, label, tabIndex }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener"
      className={className}
      aria-label={label}
      tabIndex={tabIndex}
      data-wa={location}
      onClick={() => pixel('track', 'Contact', { location })}
    >
      {children}
    </a>
  );
}
