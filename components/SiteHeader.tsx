'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { site } from '@/lib/site';

const main: { href: string; label: string }[] = [
  { href: '/services', label: 'Services' },
  { href: '/ai-solutions', label: 'AI Solutions' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/process', label: 'Process' },
  { href: '/about', label: 'About' },
];

const more: { href: string; label: string }[] = [
  { href: '/industries', label: 'Industries' },
  { href: '/engagement', label: 'Engagement Models' },
  { href: '/partnerships', label: 'Partnerships' },
  { href: '/faq', label: 'FAQ' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--primary)] text-lg font-extrabold text-white">R</span>
          <span className="text-lg font-bold text-[var(--primary)]">{site.name}<span className="text-[var(--accent)]">Soft</span></span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {main.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[var(--muted)] hover:text-[var(--primary)]">
              {l.label}
            </Link>
          ))}
          <div className="relative">
            <button
              type="button"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((v) => !v)}
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[var(--muted)] hover:text-[var(--primary)]"
            >
              More <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 mt-1 w-52 rounded-lg border border-[var(--border)] bg-white p-1 shadow-lg">
                {more.map((l) => (
                  <Link key={l.href} href={l.href} onClick={() => setMoreOpen(false)} className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-[var(--muted)]">
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/contact" className="ml-2 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[#09306f]">
            Request a quote
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-[var(--ink)] hover:bg-[var(--muted)] lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-[var(--border)] bg-white px-4 pb-4 lg:hidden" aria-label="Mobile">
          <ul className="flex flex-col py-2">
            {[...main, ...more].map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-3 text-base font-medium text-slate-800 hover:bg-[var(--muted)]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" onClick={() => setOpen(false)} className="mt-2 block rounded-lg bg-[var(--primary)] px-4 py-3 text-center font-semibold text-white">
            Request a quote
          </Link>
        </nav>
      )}
    </header>
  );
}
