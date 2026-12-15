import { notFound } from 'next/navigation';
import ConceptPage, { CONCEPTS } from '@/components/concepts/ConceptPage';
import { KEY, PRIVATE, gate } from '@/components/concepts/gate';
import { getPublicConfig } from '@/lib/book/config';

export async function generateMetadata({ params }) {
  const { id } = await params;
  return { title: CONCEPTS[id]?.name ?? 'Concepts', ...PRIVATE };
}

export default async function Concept({ params, searchParams }) {
  await gate(searchParams);
  const { id } = await params;
  if (!CONCEPTS[id]) notFound();
  return <ConceptPage id={id} cfg={getPublicConfig()} k={KEY} />;
}
