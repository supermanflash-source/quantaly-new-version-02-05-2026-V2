
"use client";

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // Se non stiamo caricando, controlliamo l'autorizzazione
    if (!loading) {
      if (!user && pathname !== '/login') {
        // Solo se NON siamo già loggati e NON siamo sulla pagina di login, facciamo il redirect
        router.replace('/login');
      } else if (user && pathname === '/login') {
        // Se siamo loggati e stiamo provando ad andare sulla pagina di login, andiamo alla home
        router.replace('/');
      } else {
        // In tutti gli altri casi, siamo autorizzati a vedere la pagina
        setAuthorized(true);
      }
    }
  }, [user, loading, pathname, router]);

  // Mostriamo un caricatore mentre verifichiamo lo stato, tranne che sulla pagina di login se non siamo loggati
  if (loading || (!authorized && pathname !== '/login')) {
    return (
      <div className="fixed inset-0 bg-[#05040a] flex flex-col items-center justify-center z-[200]">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em]">Verifica Identità...</span>
      </div>
    );
  }

  return <>{children}</>;
}
