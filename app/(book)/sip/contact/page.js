import LegalPage from '@/components/book/LegalPage';
import Contact, { hasContact } from '@/components/book/Contact';
import Todo from '@/components/book/Todo';
import { getPublicConfig } from '@/lib/book/config';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_FOOTER, WHATSAPP_URL } from '@/lib/book/script';

export const metadata = { title: 'Contact', alternates: { canonical: '/sip/contact' } };

export default function ContactPage() {
  const cfg = getPublicConfig();
  return (
    <LegalPage cfg={cfg} title="Contact">
      {cfg.legalEntityName ? (
        <p>{cfg.legalEntityName}</p>
      ) : (
        cfg.showTodoMarkers && (
          <p>
            <Todo show>legal entity name (NEXT_PUBLIC_LEGAL_ENTITY_NAME)</Todo>
          </p>
        )
      )}
      {/* The contacts the /sip page itself publishes. */}
      <ul className="space-y-1">
        <li>
          WhatsApp:{' '}
          <a className="underline" href={WHATSAPP_URL} target="_blank" rel="noopener">
            {WHATSAPP_FOOTER}
          </a>
        </li>
        <li>
          Instagram:{' '}
          <a className="underline" href={INSTAGRAM_URL} target="_blank" rel="noopener">
            @{INSTAGRAM_HANDLE}
          </a>
        </li>
      </ul>
      {(hasContact(cfg) || cfg.showTodoMarkers) && <Contact cfg={cfg} className="mt-4" />}
    </LegalPage>
  );
}
