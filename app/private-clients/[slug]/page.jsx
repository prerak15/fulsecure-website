import { notFound } from 'next/navigation';
import ProductPage, { productMetadata, productParams } from '@/components/ProductPage';
import { HUBS } from '@/lib/catalog';

export const dynamicParams = false;
export const generateStaticParams = () => productParams('private-clients');

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return productMetadata('private-clients', slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!HUBS['private-clients'].map[slug]) notFound();
  return <ProductPage hubKey="private-clients" slug={slug} />;
}
