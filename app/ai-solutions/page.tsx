import { Sparkles } from 'lucide-react';
import PageHero from '@/components/PageHero';
import CtaBanner from '@/components/CtaBanner';
import { aiSolutions } from '@/lib/content';

export default function AiSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Solutions"
        title="Applied AI that fits the way you work"
        intro="From agents to retrieval over your own documents, we build practical AI features with clear scope, guardrails and measurable results."
      />
      <section className="mx-auto max-w-[1200px] px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {aiSolutions.map((a) => (
            <article key={a.name} className="rounded-xl border border-[var(--border)] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--muted)] text-[var(--accent)]">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-semibold">{a.name}</h2>
              <p className="mt-2 text-slate-600">{a.text}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner title="Talk to us about your AI idea" />
    </>
  );
}
