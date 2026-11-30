import Link from 'next/link';
import { Check } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { partnerships, partnerAsks } from '@/lib/content';

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Partnerships"
        title="Grow together with a dependable delivery partner"
        intro="Agencies, consultancies and professionals work with us in six ways, all under NDA and with clear handovers."
      />
      <section className="mx-auto max-w-[1200px] px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {partnerships.map((p) => (
            <article key={p.name} className="rounded-xl border border-[var(--border)] bg-white p-6">
              <h2 className="text-xl font-semibold">{p.name}</h2>
              <p className="mt-2 text-slate-600">{p.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-2xl bg-[var(--muted)] p-8">
          <h2 className="text-2xl font-bold">What we ask of partners</h2>
          <ul className="mt-4 space-y-3">
            {partnerAsks.map((a) => (
              <li key={a} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />{a}</li>
            ))}
          </ul>
          <Link href="/contact" className="mt-6 inline-block rounded-lg bg-[var(--primary)] px-6 py-3 font-semibold text-white hover:bg-[#09306f]">Become a partner</Link>
        </div>
      </section>
    </>
  );
}
