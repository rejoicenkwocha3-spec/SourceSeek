import { Header } from './Header';
import { Footer } from './Footer';
export function Shell({ children }: { children: React.ReactNode }) {
  return (<><Header variant="light" /><main>{children}</main><Footer /></>);
}
export function PageHero({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <div className="eyebrow text-brand">{eyebrow}</div>
        <h1 className="mt-5 max-w-4xl text-5xl leading-[1.05] md:text-7xl">{title}</h1>
        {sub && <p className="mt-6 max-w-2xl text-xl text-neutral-600">{sub}</p>}
      </div>
    </section>
  );
}
