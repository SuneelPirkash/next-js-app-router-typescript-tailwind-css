'use client';

import { useState } from 'react';
import { portfolio } from '@/lib/content';

const filters: string[] = ['All', ...Array.from(new Set(portfolio.map((p) => p.service)))];

export default function PortfolioGrid() {
  const [active, setActive] = useState<string>('All');
  const items = active === 'All' ? portfolio : portfolio.filter((p) => p.service === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by service">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              active === f
                ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                : 'border-[var(--border)] bg-white text-slate-700 hover:bg-[var(--muted)]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-500">{items.length} {items.length === 1 ? 'project' : 'projects'} shown</p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <article key={p.name} className="rounded-xl border border-[var(--border)] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex aspect-[16/9] items-center justify-center rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--accent)]">
              <span className="text-3xl font-bold text-white">{p.name}</span>
            </div>
            <span className="mt-4 inline-block rounded-full bg-[var(--muted)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">{p.service}</span>
            <h3 className="mt-3 text-xl font-semibold">{p.name}</h3>
            <p className="mt-2 text-slate-600">{p.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
