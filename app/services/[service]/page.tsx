import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, ArrowRight } from 'lucide-react';
import { services } from '@/lib/services';
import ServiceIcon from '@/components/ServiceIcon';
import CtaBanner from '@/components/CtaBanner';

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export default async function ServiceDetail({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const item = services.find((s) => s.slug === service);
  if (!item) notFound();

  return (
    <>
      <section className="bg-[var(--muted)]">
        <div className="mx-auto max-w-[1200px] px-4 py-16 md:py-20">
          <Link href="/services" className="text-sm font-semibold text-[var(--primary)] hover:underline">&larr; All services</Link>
          <div className="mt-4 flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-[var(--primary)]">
              <ServiceIcon icon={item.icon} className="h-7 w-7" />
            </span>
            <h1 className="text-4xl font-bold md:text-5xl">{item.name}</h1>
          </div>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">{item.description}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-10 px-4 py-16 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold">What is included</h2>
          <ul className="mt-6 space-y-3">
            {item.scope.map((s) => (
              <li key={s} className="flex gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span className="text-slate-700">{s}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-12 text-2xl font-bold">Related portfolio work</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {item.portfolio.map((p) => (
              <li key={p}>
                <Link href="/portfolio" className="inline-block rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium hover:bg-[var(--muted)]">{p}</Link>
              </li>
            ))}
          </ul>
        </div>
        <aside className="h-fit rounded-xl border border-[var(--border)] bg-white p-6">
          <h2 className="text-lg font-semibold">Tools we use</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {item.tools.map((t) => (
              <li key={t} className="rounded-full bg-[var(--muted)] px-3 py-1 text-sm">{t}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-600">Pricing depends on scope. Tell us what you need and we will send a tailored quote.</p>
          <Link href="/contact" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-5 py-3 font-semibold text-white hover:bg-[#09306f]">
            Request a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </aside>
      </section>
      <CtaBanner />
    </>
  );
}
