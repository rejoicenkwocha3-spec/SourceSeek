import Link from 'next/link';
export function Logo({ dark = false, size = 40 }: { dark?: boolean; size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="SourceSeek home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" width={size} height={size * 0.83} className={dark ? 'rounded bg-white p-0.5' : ''} style={{ height: size * 0.83, width: size }} />
      <span className={`font-sans text-[26px] font-medium tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>SourceSeek</span>
    </Link>
  );
}
