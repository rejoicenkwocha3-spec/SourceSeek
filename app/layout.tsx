import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'SourceSeek | Search for AI agents', template: '%s | SourceSeek' },
  description: 'Grounded answers and the sources behind them, delivered through one search API built for AI agents.',
  icons: { icon: '/icon.png' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
