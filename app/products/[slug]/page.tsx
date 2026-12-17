import { notFound } from 'next/navigation';
import { PRODUCTS } from '@/lib/content';
import { DetailPage } from '@/components/DetailPage';
export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: { params: { slug: string } }) { return { title: PRODUCTS.find((p) => p.slug === params.slug)?.title }; }
export default function P({ params }: { params: { slug: string } }) {
  const page = PRODUCTS.find((p) => p.slug === params.slug); if (!page) notFound();
  return <DetailPage page={page} label="Product" all={PRODUCTS} base="/products" />;
}
