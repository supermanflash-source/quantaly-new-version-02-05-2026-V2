"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Home, 
  MessageSquare, 
  FileText, 
  BrainCircuit, 
  Calculator, 
  Languages, 
  Settings,
  Users,
  Zap,
  LogOut,
  User as UserIcon,
  ChevronDown,
  LayoutGrid,
  ShieldCheck,
  Network,
  ListFilter,
  Layers,
  SearchCode,
  Share2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 border-r border-white/5 bg-black/40 backdrop-blur-3xl flex flex-col z-50">
      <div className="p-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-primary neon-glow flex items-center justify-center transition-all group-hover:scale-105">
            <Zap className="text-white w-6 h-6" fill="white" />
          </div>
          <span className="text-xl font-black tracking-tighter neon-text">QUANTALY</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto scrollbar-custom pb-10">
        <div className="px-4 py-2 text-[8px] font-bold text-white/10 uppercase tracking-[0.3em] mb-2">Ecosystem Tools</div>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all group relative",
                isActive 
                  ? "bg-primary/10 text-primary border border-primary/20" 
                  : "text-white/30 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-4 h-4 transition-all", isActive ? "scale-110" : "opacity-50 group-hover:opacity-100")} />
              <span className="font-bold text-[11px] tracking-tight uppercase">{item.label}</span>
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 bg-primary rounded-r-full shadow-[0_0_10px_rgba(255,45,120,0.8)]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-6">
        <Link href="/settings" className={cn(
          "flex items-center gap-3 px-5 py-4 rounded-xl transition-all font-bold text-[11px] uppercase tracking-widest",
          pathname === '/settings' ? "bg-white/10 text-white" : "text-white/20 hover:text-white hover:bg-white/5"
        )}>
          <Settings className="w-4 h-4" />
          <span>Impostazioni</span>
        </Link>
      </div>
    </aside>
  );
}

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const pageTitle = navItems.find(item => item.href === pathname)?.label || 'Hub';

  return (
    <header className="h-20 fixed top-0 right-0 left-64 bg-black/20 backdrop-blur-3xl border-b border-white/5 flex items-center justify-between px-10 z-40">
      <div className="flex items-center gap-5">
        <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
          <LayoutGrid className="w-4 h-4 text-white/30" />
        </div>
        <div className="flex flex-col">
          <span className="text-[8px] font-bold text-primary uppercase tracking-[0.4em]">Sezione</span>
          <h2 className="text-lg font-black tracking-tight uppercase">{pageTitle}</h2>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-3 hover:bg-white/5 p-1.5 pr-4 rounded-2xl transition-all outline-none border border-transparent hover:border-white/10 group">
            <div className="w-10 h-10 rounded-xl border-2 border-primary/30 p-0.5 overflow-hidden shadow-xl">
              <img src="https://picsum.photos/seed/quantaly-user/200/200" className="w-full h-full rounded-lg object-cover" alt="User" />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-xs font-bold text-white uppercase tracking-tight">Profilo</span>
              <span className="text-[8px] font-bold text-primary uppercase tracking-widest">Studente</span>
            </div>
            <ChevronDown className="w-3 h-3 text-white/20 transition-transform group-data-[state=open]:rotate-180" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64 glass-card border-white/10 mt-4 p-3">
            <DropdownMenuLabel className="px-3 py-3 flex flex-col gap-1">
              <span className="text-sm font-black uppercase">Il Tuo Spazio</span>
              <span className="text-[9px] text-white/30 font-mono tracking-widest uppercase">Privacy locale attiva</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-white/5 my-2" />
            <DropdownMenuItem className="rounded-xl py-3 px-4 cursor-pointer focus:bg-primary/20 gap-3 group" onClick={() => router.push('/settings')}>
              <UserIcon className="w-4 h-4 text-white/40 group-hover:text-primary transition-colors" />
              <span className="font-bold text-[10px] uppercase tracking-widest">Profilo</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-xl py-3 px-4 cursor-pointer focus:bg-primary/20 gap-3 group" onClick={() => router.push('/settings')}>
              <Settings className="w-4 h-4 text-white/40 group-hover:text-primary transition-colors" />
              <span className="font-bold text-[10px] uppercase tracking-widest">Preferenze AI</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/5 my-2" />
            <DropdownMenuItem className="rounded-xl py-3 px-4 cursor-pointer focus:bg-destructive/20 text-destructive gap-3 group" onClick={() => router.push('/login')}>
              <LogOut className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              <span className="font-bold text-[10px] uppercase tracking-widest">Esci Sessione</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}