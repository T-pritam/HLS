import { notFound } from 'next/navigation';

/**
 * /concepts is for the team only and is removed once a concept is picked:
 * no links to it, noindex, and a 404 unless the URL carries ?k=KEY.
 * shortcut: a shared key in the URL, not real auth; fine for throwaway mockups.
 */
export const KEY = 'hls-pick';

export const PRIVATE = { robots: { index: false, follow: false, nocache: true } };

export async function gate(searchParams) {
  const { k } = await searchParams;
  if (k !== KEY) notFound();
}
