import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductDetailClient from './ProductDetailClient';
import { getProductByHandle, ALL_STORE_PRODUCTS } from '../../../data/kelmeOfficialData';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = getProductByHandle(handle);

  if (!product) {
    return {
      title: 'Product Not Found | KELME',
    };
  }

  return {
    title: `${product.title} | KELME Official`,
    description: product.description || `Buy ${product.title} at official KELME store.`,
    openGraph: {
      images: [product.primaryImg],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = getProductByHandle(handle);

  if (!product) {
    notFound();
  }

  // Get related products from same category
  const related = ALL_STORE_PRODUCTS.filter(
    (p) => p.category === product.category && p.handle !== product.handle
  ).slice(0, 4);

  return <ProductDetailClient product={product} relatedProducts={related} />;
}
