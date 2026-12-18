import { notFound } from 'next/navigation';
import ProductPage, { productMetadata, productParams } from '@/components/ProductPage';
import { HUBS } from '@/lib/catalog';

export const dynamicParams = false;
export const generateStaticParams = () => productParams('commercial');

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return productMetadata('commercial', slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!HUBS['commercial'].map[slug]) notFound();
  return <ProductPage hubKey="commercial" slug={slug} />;
}
