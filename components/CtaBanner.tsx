import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { site } from '@/lib/site';

export default function CtaBanner({ title = 'Ready to build something great?' }: { title?: string }) {
  return (
    <section className="mx-auto mt-20 max-w-[1200px] px-4">
      <div className="rounded-2xl bg-[var(--primary)] px-6 py-12 text-center text-white md:px-12">
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-blue-100">Tell us what you need. We reply within {site.replyTime} and sign an NDA on request.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-[var(--primary)] hover:bg-slate-100">
            Request a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a href={`https://wa.me/${site.whatsappDigits}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10">
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
