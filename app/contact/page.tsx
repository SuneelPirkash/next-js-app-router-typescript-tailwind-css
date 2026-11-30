import { Mail, Phone, MapPin, Clock, Globe } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { site, photos } from '@/lib/site';

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a conversation"
        intro={`Tell us what you need. We reply within ${site.replyTime} and sign an NDA on request.`}
      />
      <section className="mx-auto grid max-w-[1200px] gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">Get in touch</h2>
          <ul className="mt-6 space-y-4">
            <li className="flex gap-3"><Mail className="mt-1 h-5 w-5 text-[var(--primary)]" aria-hidden="true" /><div><p className="text-sm text-slate-500">Email</p><a className="font-medium hover:underline" href={`mailto:${site.email}`}>{site.email}</a></div></li>
            <li className="flex gap-3"><Phone className="mt-1 h-5 w-5 text-[var(--primary)]" aria-hidden="true" /><div><p className="text-sm text-slate-500">WhatsApp</p><a className="font-medium hover:underline" href={`https://wa.me/${site.whatsappDigits}`} target="_blank" rel="noopener noreferrer">{site.whatsapp}</a></div></li>
            <li className="flex gap-3"><MapPin className="mt-1 h-5 w-5 text-[var(--primary)]" aria-hidden="true" /><div><p className="text-sm text-slate-500">Address</p><p className="font-medium">{site.address}</p></div></li>
            <li className="flex gap-3"><Clock className="mt-1 h-5 w-5 text-[var(--primary)]" aria-hidden="true" /><div><p className="text-sm text-slate-500">Opening hours</p><p className="font-medium">{site.hours}, {site.hoursNote}</p></div></li>
            <li className="flex gap-3"><Globe className="mt-1 h-5 w-5 text-[var(--primary)]" aria-hidden="true" /><div><p className="text-sm text-slate-500">Web and LinkedIn</p><p className="font-medium">{site.website} · <a className="hover:underline" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></p></div></li>
          </ul>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photos.contact.url} alt={photos.contact.alt} loading="lazy" className="mt-8 aspect-[16/9] w-full rounded-xl object-cover" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Send an enquiry</h2>
          <div className="mt-6"><ContactForm /></div>
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-4">
        <h2 className="text-2xl font-bold">Find us</h2>
        <iframe
          loading="lazy"
          title="Map of Hyderabad, Sindh, Pakistan"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}
          className="mt-6 aspect-[16/7] w-full rounded-xl border border-[var(--border)]"
        />
      </section>
    </>
  );
}
