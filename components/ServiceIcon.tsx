import { Globe, Sparkles, Phone, Search, Users, ShieldCheck } from 'lucide-react';
import type { Service } from '@/lib/services';

export default function ServiceIcon({ icon, className = 'h-6 w-6' }: { icon: Service['icon']; className?: string }) {
  switch (icon) {
    case 'web':
      return <Globe className={className} aria-hidden="true" />;
    case 'ai':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'app':
      return <Phone className={className} aria-hidden="true" />;
    case 'marketing':
      return <Search className={className} aria-hidden="true" />;
    case 'business':
      return <Users className={className} aria-hidden="true" />;
    default:
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}
