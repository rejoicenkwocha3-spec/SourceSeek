import { notFound } from 'next/navigation';
import { SOLUTIONS } from '@/lib/content';
import { DetailPage } from '@/components/DetailPage';
export const dynamicParams = false;
export const generateStaticParams = () => SOLUTIONS.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: { params: { slug: string } }) { return { title: SOLUTIONS.find((p) => p.slug === params.slug)?.title }; }
export default function P({ params }: { params: { slug: string } }) {
  const page = SOLUTIONS.find((p) => p.slug === params.slug); if (!page) notFound();
  return <DetailPage page={page} label="Solution" all={SOLUTIONS} base="/solutions" />;
}
