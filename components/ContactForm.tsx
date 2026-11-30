'use client';

import { useState } from 'react';
import { useToast } from '@/components/ToastProvider';

export default function ContactForm() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [need, setNeed] = useState('');

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    showToast('Thanks, we will reply within 24 to 48 hours.');
    setName('');
    setEmail('');
    setNeed('');
  }

  const field =
    'mt-1 w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2.5 text-base focus:border-[var(--primary)]';

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-xl border border-[var(--border)] bg-white p-6">
      <div>
        <label htmlFor="cf-name" className="text-sm font-semibold">Name</label>
        <input id="cf-name" name="name" required value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" />
      </div>
      <div>
        <label htmlFor="cf-email" className="text-sm font-semibold">Email</label>
        <input id="cf-email" name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={field} autoComplete="email" />
      </div>
      <div>
        <label htmlFor="cf-need" className="text-sm font-semibold">What do you need?</label>
        <textarea id="cf-need" name="need" required rows={5} value={need} onChange={(e) => setNeed(e.target.value)} className={field} />
      </div>
      <button type="submit" className="w-full rounded-lg bg-[var(--primary)] px-6 py-3 font-semibold text-white hover:bg-[#09306f]">
        Send enquiry
      </button>
    </form>
  );
}
