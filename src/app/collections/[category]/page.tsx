import React from 'react';
import { Metadata } from 'next';
import CollectionClient from './CollectionClient';
import { COLLECTIONS_META } from '../../../data/kelmeOfficialData';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = COLLECTIONS_META[category] || {
    title: `${category.replace(/-/g, ' ').toUpperCase()} | KELME`,
    description: 'Official KELME collection products.',
  };

  return {
    title: `${meta.title} | KELME Official`,
    description: meta.description,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  return <CollectionClient category={category} />;
}
