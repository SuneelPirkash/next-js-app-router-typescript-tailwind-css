import Link from 'next/link';
import PageHero from '@/components/PageHero';
import CtaBanner from '@/components/CtaBanner';
import { engagementModels } from '@/lib/content';

export default function EngagementPage() {
  return (
    <>
      <PageHero
        eyebrow="Engagement Models"
        title="Five ways to work with us"
        intro="Choose the model that matches your scope and budget. Not sure which fits? Request a quote and we will recommend one."
      />
      <section className="mx-auto max-w-[1200px] px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {engagementModels.map((m) => (
            <article key={m.name} className="flex flex-col rounded-xl border border-[var(--border)] bg-white p-6">
              {m.badge && (
                <span className="mb-3 w-fit rounded-full bg-[var(--accent)]/15 px-3 py-1 text-xs font-semibold text-[#007a7a]">{m.badge}</span>
              )}
              <h2 className="text-xl font-semibold">{m.name}</h2>
              <p className="mt-1 text-sm font-medium text-[var(--primary)]">Best for: {m.bestFor}</p>
              <p className="mt-3 flex-1 text-slate-600">{m.text}</p>
              <Link href="/contact" className="mt-5 font-semibold text-[var(--primary)] hover:underline">Request a quote</Link>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
