import { Building2 } from 'lucide-react';
import PageHero from '@/components/PageHero';
import CtaBanner from '@/components/CtaBanner';
import { industries } from '@/lib/content';

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Experience across eight industries"
        intro="Each sector has its own data and its own workflow. Here is where AI and automation already help most."
      />
      <section className="mx-auto max-w-[1200px] px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((i) => (
            <article key={i.name} className="rounded-xl border border-[var(--border)] bg-white p-6">
              <Building2 className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="mt-3 text-lg font-semibold">{i.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{i.useCase}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
