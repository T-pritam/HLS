import SipPage from '@/components/book/sip/SipPage';
import { getPublicConfig } from '@/lib/book/config';

export const metadata = { alternates: { canonical: '/sip' } };

export default function Page() {
  return <SipPage cfg={getPublicConfig()} />;
}
