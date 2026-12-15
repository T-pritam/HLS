import { CONCEPTS } from '@/components/concepts/ConceptPage';
import { KEY, PRIVATE, gate } from '@/components/concepts/gate';
import '@/components/concepts/concepts.css';

export const metadata = { title: 'Concepts', ...PRIVATE };

export default async function ConceptsIndex({ searchParams }) {
  await gate(searchParams);
  return (
    <main className="cx cx-index">
      <div className="cx-wrap">
        <h1 className="cx-h2">/sip concepts</h1>
        <p className="cx-p">Same content (the mockup), two directions. Open each on a phone too. Not linked anywhere; this page and both concepts are removed once one is picked.</p>
        <ul className="cx-index-list">
          {Object.entries(CONCEPTS).map(([id, c]) => (
            <li key={id}>
              <a href={`/concepts/${id}?k=${KEY}`}>{c.name}</a>
            </li>
          ))}
          <li>
            <a href="/sip">The live /sip page, for comparison</a>
          </li>
        </ul>
      </div>
    </main>
  );
}
