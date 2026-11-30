import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Service } from '@/lib/services';
import ServiceIcon from '@/components/ServiceIcon';

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col rounded-xl border border-[var(--border)] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--muted)] text-[var(--primary)]">
        <ServiceIcon icon={service.icon} />
      </span>
      <h3 className="mt-4 text-xl font-semibold">{service.name}</h3>
      <p className="mt-2 flex-1 text-slate-600">{service.summary}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--primary)]">
        Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
