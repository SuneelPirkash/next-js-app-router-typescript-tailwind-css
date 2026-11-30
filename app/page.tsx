import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { services } from '@/lib/services';
import { processSteps } from '@/lib/content';
import { stats, techStack, photos, site } from '@/lib/site';
import ServiceCard from '@/components/ServiceCard';
import CtaBanner from '@/components/CtaBanner';

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-b from-[var(--muted)] to-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">{site.fullName}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-[var(--ink)] md:text-5xl">
              Engineering scalable digital solutions and AI innovations.
            </h1>
            <p className="mt-5 text-lg text-slate-600">
              We turn complex business requirements into high-performance web, app and marketing platforms.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 font-semibold text-white hover:bg-[#09306f]">
                Request a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/portfolio" className="rounded-lg border border-[var(--border)] bg-white px-6 py-3 font-semibold text-[var(--ink)] hover:bg-[var(--muted)]">
                View our work
              </Link>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photos.hero.url} alt={photos.hero.alt} className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" />
        </div>
      </section>

      <section aria-label="Company statistics" className="border-y border-[var(--border)] bg-white">
        <dl className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="order-2 mt-1 text-sm text-slate-600">{s.label}</dt>
              <dd className="text-4xl font-bold text-[var(--primary)]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pt-20">
        <h2 className="text-3xl font-bold">What we do</h2>
        <p className="mt-3 max-w-2xl text-slate-600">Web, AI, apps, marketing and business development from one remote team.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
        <div className="mt-8">
          <Link href="/services" className="inline-flex items-center gap-1 font-semibold text-[var(--primary)] hover:underline">
            See all services <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="mt-20 bg-[var(--muted)]">
        <div className="mx-auto max-w-[1200px] px-4 py-16">
          <h2 className="text-3xl font-bold">How we work</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((p) => (
              <li key={p.n} className="rounded-xl bg-white p-6">
                <span className="text-3xl font-bold text-[var(--accent)]">{p.n}</span>
                <h3 className="mt-2 text-lg font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.text}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-700">
            {['NDA-ready', 'Replies within 24 to 48 hours', 'Remote delivery worldwide'].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pt-16" aria-labelledby="stack-title">
        <h2 id="stack-title" className="text-center text-sm font-semibold uppercase tracking-widest text-slate-500">Technology we work with</h2>
        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {techStack.map((t) => (
            <li key={t} className="rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium text-slate-700">{t}</li>
          ))}
        </ul>
      </section>

      <CtaBanner title="Start a conversation" />
    </>
  );
}
