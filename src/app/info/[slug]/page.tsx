import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { INFO_PAGES } from '../../../data/infoPages';
import InfoText from './InfoText';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(INFO_PAGES).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = INFO_PAGES[slug]?.ka;
  return page ? { title: page.title, description: page.body[0], alternates: { canonical: `/info/${slug}` } } : {};
}

export default async function InfoPage({ params }: Props) {
  const { slug } = await params;
  if (!INFO_PAGES[slug]) notFound();
  return <InfoText slug={slug} />;
}
