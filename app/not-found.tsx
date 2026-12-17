import Link from 'next/link';
import { Shell } from '@/components/Shell';
export default function NF() { return <Shell><div className="px-5 py-32 text-center"><h1 className="text-7xl">404</h1><p className="mt-4 text-neutral-600">That page does not exist.</p><Link href="/" className="btn-black mt-8">Home</Link></div></Shell>; }
