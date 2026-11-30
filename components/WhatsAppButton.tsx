import { Phone } from 'lucide-react';
import { site } from '@/lib/site';

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${site.whatsappDigits}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#128c4a] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#0e7a3f]"
    >
      <Phone className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
