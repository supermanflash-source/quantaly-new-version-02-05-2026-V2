"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Home, MessageSquare, FileText, BrainCircuit, Calculator, Languages, 
  Settings, Users, Zap, LogOut, User as UserIcon, 
  LayoutGrid, ShieldCheck, Network, ListFilter, Layers, SearchCode, 
  Share2, Menu, X, Wifi, WifiOff
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";

const navItems = [
  { icon: Home, label: 'Hub', href: '/' },
  { icon: MessageSquare, label: 'AI Tutor', href: '/tutor' },
  { icon: Zap, label: 'Simulatore', href: '/simulator' },
  { icon: FileText, label: 'Riassunti', href: '/summarizer' },
  { icon: SearchCode, label: 'Analisi Critica', href: '/critical-analysis' },
  { icon: Network, label: 'Mappe Concettuali', href: '/concept-maps' },
  { icon: Layers, label: 'Multi-Level', href: '/multi-level' },
  { icon: ListFilter, label: 'Teacher Mode', href: '/teacher-mode' },
  { icon: BrainCircuit, label: 'Flashcard', href: '/flashcards' },
  { icon: Calculator, label: 'Matematica', href: '/math' },
  { icon: Languages, label: 'Traduttore', href: '/translator' },
  { icon: Users, label: 'Quiz', href: '/quiz' },
  { icon: Share2, label: 'P2P Hub', href: '/p2p-hub' },
  { icon: ShieldCheck, label: 'Registro Locale', href: '/competence-registry' },
];

export function Sidebar() {
  const pathname = usePathname();
  const [activeRect, setActiveRect] = useState({ top: 0, height: 0 });
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const activeItem = navRef.current?.querySelector(`[data-active="true"]`);
    if (activeItem) {
      const rect = (activeItem as HTMLElement).getBoundingClientRect();
      const parentRect = navRef.current?.getBoundingClientRect();
      if (parentRect) {
        setActiveRect({ top: rect.top - parentRect.top, height: rect.height });
      }
    }
  }, [pathname]);

  const triggerHaptic = () => {
    if ('vibrate' in navigator) navigator.vibrate(10);
  };

  return (
    <aside className="hidden lg:flex w-64 h-screen fixed left-0 top-0 glass-console flex-col z-50">
      <div className="p-8 pb-4">
        <Link href="/" className="flex flex-col gap-1 group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary neon-glow flex items-center justify-center transition-all group-hover:scale-110">
              <Zap className="text-white w-6 h-6" fill="white" />
            </div>
            <span className="text-xl font-black tracking-tighter neon-text">QUANTALY</span>
          </div>
          <div className="mt-4 px-1 overflow-hidden">
            <div className="flex whitespace-nowrap animate-marquee text-[7px] font-mono text-white/20 uppercase tracking-[0.2em]">
              GPU_STATUS: OPTIMAL // ENCRYPTION: ACTIVE // QUANTUM_LINK: STABLE // &nbsp;
              GPU_STATUS: OPTIMAL // ENCRYPTION: ACTIVE // QUANTUM_LINK: STABLE
            </div>
          </div>
        </Link>
      </div>

      <nav ref={navRef} className="flex-1 px-4 py-6 space-y-1 overflow-y-auto scrollbar-hide pb-10 relative">
        <div className="px-4 py-2 text-[8px] font-black text-white/10 uppercase tracking-[0.4em] mb-4">Console di Comando</div>
        
        {/* Neon Active Indicator */}
        <div 
          className="neon-line-active"
          style={{ 
            top: `${activeRect.top}px`, 
            height: `${activeRect.height}px`,
            opacity: activeRect.height > 0 ? 1 : 0 
          }}
        />

        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={triggerHaptic}
              data-active={isActive}
              className={cn(
                "flex items-center gap-4 px-4 py-3 rounded-xl transition-all group relative",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-white/30 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn(
                "w-4 h-4 transition-all duration-300", 
                isActive ? "scale-110 drop-shadow-[0_0_8px_rgba(51,204,255,0.8)]" : "opacity-50 group-hover:opacity-100 group-hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.4)]"
              )} />
              <span className="font-bold text-[10px] tracking-[0.1em] uppercase">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5">
        <Link href="/settings" className={cn(
          "flex items-center gap-3 px-5 py-4 rounded-xl transition-all font-bold text-[10px] uppercase tracking-widest",
          pathname === '/settings' ? "bg-white/10 text-white" : "text-white/20 hover:text-white hover:bg-white/5"
        )}>
          <Settings className="w-4 h-4" />
          <span>Sincronizzazione</span>
        </Link>
      </div>
    </aside>
  );
}

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const pageTitle = navItems.find(item => item.href === pathname)?.label || 'Hub';

  useEffect(() => {
    const handleStatus = () => setIsOffline(!navigator.onLine);
    window.addEventListener('online', handleStatus);
    window.addEventListener('offline', handleStatus);
    handleStatus();
    return () => {
      window.removeEventListener('online', handleStatus);
      window.removeEventListener('offline', handleStatus);
    };
  }, []);

  const triggerHaptic = () => {
    if ('vibrate' in navigator) navigator.vibrate(10);
  };

  return (
    <header className="h-16 lg:h-20 fixed top-0 right-0 left-0 lg:left-64 bg-black/10 backdrop-blur-3xl border-b border-white/5 flex items-center justify-between px-4 lg:px-10 z-40">
      <div className="flex items-center gap-3 lg:gap-5">
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button className="p-2 hover:bg-white/5 rounded-lg text-white/60">
                <Menu className="w-6 h-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0 bg-[#0A0A0A] border-r border-white/5 backdrop-blur-3xl">
              <SheetTitle className="sr-only">Navigazione Quantaly</SheetTitle>
              <SheetDescription className="sr-only">Moduli di sistema.</SheetDescription>
              <div className="p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                  <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(51,204,255,0.5)]">
                      <Zap className="text-white w-5 h-5" fill="white" />
                    </div>
                    <span className="text-lg font-black tracking-tighter text-white">QUANTALY</span>
                  </Link>
                  <button onClick={() => setIsOpen(false)} className="text-white/40"><X className="w-5 h-5" /></button>
                </div>
                <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-hide pr-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => { setIsOpen(false); triggerHaptic(); }}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                        pathname === item.href ? "bg-primary/10 text-primary" : "text-white/40"
                      )}
                    >
                      <item.icon className="w-4 h-4" />
                      <span className="font-bold text-xs uppercase">{item.label}</span>
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        
        <div className="flex items-center gap-3 lg:gap-5">
          <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
            <LayoutGrid className="w-4 h-4 text-white/30" />
          </div>
          <div className="flex flex-col">
            <span className="text-[7px] font-black text-primary uppercase tracking-[0.4em] mb-0.5">Modulo Attivo</span>
            <h2 className="text-sm lg:text-lg font-black tracking-tight uppercase text-white/90">{pageTitle}</h2>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-4 lg:gap-6">
        <div className={cn(
          "flex items-center gap-2 px-3 py-1.5 rounded-full border text-[7px] font-black uppercase tracking-widest transition-all",
          isOffline ? "bg-amber-500/10 border-amber-500/30 text-amber-500" : "bg-emerald-500/10 border-emerald-500/30 text-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.2)]"
        )}>
          {isOffline ? <WifiOff className="w-2.5 h-2.5" /> : <Wifi className="w-2.5 h-2.5" />}
          {isOffline ? 'OFFLINE' : 'SECURE_LINK'}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-3 hover:bg-white/5 p-1 rounded-xl transition-all outline-none">
            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl border-2 border-primary/30 p-0.5 overflow-hidden shadow-2xl relative group">
              <img src="https://picsum.photos/seed/quantaly-user/200/200" className="w-full h-full rounded-lg object-cover" alt="User" />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 glass-console border-white/10 mt-2 p-2">
            <DropdownMenuItem className="rounded-lg py-2.5 cursor-pointer focus:bg-primary/20 gap-3" onClick={() => router.push('/settings')}>
              <UserIcon className="w-4 h-4 text-white/40" />
              <span className="font-bold text-[9px] uppercase tracking-widest">Sincronizzazione</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/5" />
            <DropdownMenuItem className="rounded-lg py-2.5 cursor-pointer focus:bg-destructive/20 text-destructive gap-3" onClick={() => router.push('/login')}>
              <LogOut className="w-4 h-4" />
              <span className="font-bold text-[9px] uppercase tracking-widest">Disconnetti</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}