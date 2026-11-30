import { Check } from 'lucide-react';
import PageHero from '@/components/PageHero';
import CtaBanner from '@/components/CtaBanner';
import { founders, strengths, snapshot } from '@/lib/content';
import { photos } from '@/lib/site';

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A Hyderabad software house with a global outlook"
        intro="RathiSoft Innovation serves clients in Pakistan, the UK, USA, Australia, Europe and the Middle East, combining local engineering talent with international delivery standards."
      />
      <section className="mx-auto grid max-w-[1200px] items-start gap-10 px-4 py-16 md:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photos.about.url} alt={photos.about.alt} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
        <div>
          <h2 className="text-2xl font-bold">Company snapshot</h2>
          <dl className="mt-6 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-white">
            {snapshot.map((s) => (
              <div key={s.label} className="grid grid-cols-3 gap-4 px-4 py-3 text-sm">
                <dt className="font-semibold text-slate-600">{s.label}</dt>
                <dd className="col-span-2">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4">
        <h2 className="text-3xl font-bold">Founders</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {founders.map((f) => (
            <article key={f.name} className="flex gap-5 rounded-xl border border-[var(--border)] bg-white p-6">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-xl font-bold text-white">{f.initials}</span>
              <div>
                <h3 className="text-xl font-semibold">{f.name}</h3>
                <p className="text-sm font-medium text-[var(--accent)]">{f.role}</p>
                <p className="mt-2 text-slate-600">{f.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-[1200px] px-4">
        <h2 className="text-3xl font-bold">Why clients choose us</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {strengths.map((s) => (
            <div key={s.name} className="rounded-xl bg-[var(--muted)] p-6">
              <Check className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="mt-2 font-semibold">{s.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
