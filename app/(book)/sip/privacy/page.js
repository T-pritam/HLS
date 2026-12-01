import LegalPage from '@/components/book/LegalPage';
import { getPublicConfig } from '@/lib/book/config';
import { WHATSAPP_FOOTER } from '@/lib/book/script';

export const metadata = { title: 'Privacy Notice', alternates: { canonical: '/sip/privacy' } };

/**
 * Plain-language notice for /sip as it works now: Calendly booking, WhatsApp,
 * the Meta Pixel and the booking sheet. The client asked for it to mention the
 * Pixel (1 Dec 2026). Keep it in step with what the page actually collects.
 */
export default function PrivacyPage() {
  const cfg = getPublicConfig();
  const who = cfg.legalEntityName || 'HIM LIFE SCHOOL';
  return (
    <LegalPage cfg={cfg} title="Privacy Notice">
      <p>
        This explains what {who} (&ldquo;HLS&rdquo;, &ldquo;we&rdquo;) collects when you visit this page or book the
        free mentorship call, and what we do with it.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          When you book: your name, email, WhatsApp number, whether you are writing CA Inter or Final, and how many
          attempts you have written. You enter these in Calendly, our booking tool.
        </li>
        <li>When you message us on WhatsApp: your number and what you send us.</li>
        <li>
          When you visit this page: the ad or link that brought you here, and whether you tapped the booking or
          WhatsApp buttons. We use the Meta Pixel for this, which sets cookies in your browser.
        </li>
      </ul>
      <h2>Why we use it</h2>
      <ul>
        <li>To confirm and run your call, and to contact you about it.</li>
        <li>To see which of our ads work. Meta uses the Pixel data to measure and show our ads.</li>
      </ul>
      <h2>Who sees it</h2>
      <p>
        The HLS team that handles your call, and the services we use to run it: Calendly for bookings, Google for
        our booking sheet and calendar, Meta for the Pixel and WhatsApp, and our hosting provider. We do not sell
        your details.
      </p>
      <h2>Marksheets</h2>
      <p>
        We don&rsquo;t collect them on this page. If you share them on the call or on WhatsApp, we use them only for
        your mentorship.
      </p>
      <h2>Your choices</h2>
      <p>
        To see, correct or delete your details, message us on WhatsApp at{' '}
        <span className="whitespace-nowrap">{WHATSAPP_FOOTER}</span>. You can also block or
        clear cookies in your browser settings.
      </p>
    </LegalPage>
  );
}
