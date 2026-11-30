import Link from 'next/link';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { site } from '@/lib/site';

export default function SiteFooter() {
  return (
    <footer className="mt-24 bg-[var(--ink)] text-slate-300">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="text-xl font-bold text-white">{site.fullName}</p>
          <p className="mt-3 text-sm leading-relaxed">Engineering scalable digital solutions and AI innovations for clients worldwide.</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/services">Services</Link></li>
            <li><Link className="hover:text-white" href="/ai-solutions">AI Solutions</Link></li>
            <li><Link className="hover:text-white" href="/portfolio">Portfolio</Link></li>
            <li><Link className="hover:text-white" href="/process">Our Process</Link></li>
            <li><Link className="hover:text-white" href="/industries">Industries</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/about">About</Link></li>
            <li><Link className="hover:text-white" href="/engagement">Engagement Models</Link></li>
            <li><Link className="hover:text-white" href="/partnerships">Partnerships</Link></li>
            <li><Link className="hover:text-white" href="/faq">FAQ</Link></li>
            <li><Link className="hover:text-white" href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" /><a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" /><a className="hover:text-white" href={`https://wa.me/${site.whatsappDigits}`}>{site.whatsapp}</a></li>
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" /><span>{site.address}</span></li>
            <li className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" /><span>Hours: {site.hours}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-5 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.fullName}. All rights reserved.</p>
          <p>Photos: Unsplash contributors, via unsplash.com.</p>
        </div>
      </div>
    </footer>
  );
}
