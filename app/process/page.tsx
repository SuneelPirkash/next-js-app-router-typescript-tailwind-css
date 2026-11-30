import { Check } from 'lucide-react';
import PageHero from '@/components/PageHero';
import CtaBanner from '@/components/CtaBanner';
import { processSteps } from '@/lib/content';
import { photos } from '@/lib/site';

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="A clear path from idea to launch and beyond"
        intro="Four stages, short sprints and regular demos, so you always know what is happening and what comes next."
      />
      <section className="mx-auto max-w-[1200px] px-4 py-16">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photos.process.url} alt={photos.process.alt} loading="lazy" className="aspect-[21/9] w-full rounded-2xl object-cover" />
        <ol className="mt-12 grid gap-6 md:grid-cols-2">
          {processSteps.map((p) => (
            <li key={p.n} className="rounded-xl border border-[var(--border)] bg-white p-6">
              <span className="text-4xl font-bold text-[var(--accent)]">{p.n}</span>
              <h2 className="mt-2 text-xl font-semibold">{p.name}</h2>
              <p className="mt-2 text-slate-600">{p.text}</p>
              <ul className="mt-4 space-y-2">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2 text-sm text-slate-700">
                    <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />{pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
      <CtaBanner />
    </>
  );
}
