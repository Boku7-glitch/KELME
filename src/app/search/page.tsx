import type { Metadata } from 'next';
import SearchResults from './SearchResults';

export const metadata: Metadata = { title: 'ძებნა', robots: { index: false } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  return <SearchResults query={(Array.isArray(q) ? q[0] : q) ?? ''} />;
}
