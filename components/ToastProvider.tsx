'use client';

import { createContext, useCallback, useContext, useState } from 'react';
import { Check } from 'lucide-react';

type ToastContextValue = { showToast: (message: string) => void };

const ToastContext = createContext<ToastContextValue>({ showToast: () => {} });

export function useToast(): ToastContextValue {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);

  const showToast = useCallback((m: string) => {
    setMessage(m);
    window.setTimeout(() => setMessage(null), 4500);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4">
        {message && (
          <div className="toast-in pointer-events-auto flex items-center gap-3 rounded-lg bg-[var(--ink)] px-5 py-3 text-sm text-white shadow-xl">
            <Check className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <span>{message}</span>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}
