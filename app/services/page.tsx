import { Check } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ServiceCard from '@/components/ServiceCard';
import CtaBanner from '@/components/CtaBanner';
import { services, moreServices } from '@/lib/services';

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything you need to build and grow digitally"
        intro="Six core practices plus supporting services, delivered by one remote team. Every service ends with a request for a tailored quote."
      />
      <section className="mx-auto max-w-[1200px] px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-4">
        <h2 className="text-3xl font-bold">And more</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {moreServices.map((m) => (
            <div key={m.name} className="flex gap-3 rounded-xl border border-[var(--border)] bg-white p-5">
              <Check className="mt-1 h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <h3 className="font-semibold">{m.name}</h3>
                <p className="mt-1 text-slate-600">{m.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
