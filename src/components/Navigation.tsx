"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Home, 
  MessageSquare, 
  FileText, 
  BrainCircuit, 
  Calculator, 
  Languages, 
  Calendar, 
  BarChart3, 
  Settings,
  Users,
  Timer,
  Zap,
  LogOut,
  User as UserIcon,
  ChevronDown,
  Sparkles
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
  { icon: Home, label: 'Dashboard', href: '/' },
  { icon: MessageSquare, label: 'Tutor AI', href: '/tutor' },
  { icon: Zap, label: 'Simulatore', href: '/simulator' },
  { icon: FileText, label: 'Riassuntore', href: '/summarizer' },
  { icon: BrainCircuit, label: 'Flashcard', href: '/flashcards' },
  { icon: Calculator, label: 'Problem Solver', href: '/math' },
  { icon: Languages, label: 'Traduttore', href: '/translator' },
  { icon: Users, label: 'Quiz AI', href: '/quiz' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 border-r border-white/5 bg-[#05040a]/40 backdrop-blur-3xl flex flex-col z-50">
      <div className="p-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-primary neon-glow flex items-center justify-center transition-transform group-hover:scale-110">
            <Zap className="text-white w-6 h-6" fill="white" />
          </div>
          <span className="text-2xl font-black tracking-tighter neon-text">QUANTALY</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto scrollbar-custom">
        <div className="px-4 py-2 text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Menu Principale</div>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group relative overflow-hidden",
                isActive 
                  ? "bg-primary/10 text-primary border border-primary/20 neon-glow" 
                  : "text-white/40 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-primary" : "text-white/20 group-hover:text-white")} />
              <span className="font-bold text-sm tracking-tight">{item.label}</span>
              {isActive && <div className="absolute right-0 top-0 h-full w-1 bg-primary rounded-l-full shadow-[0_0_15px_rgba(168,85,247,0.8)]" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <Link href="/settings" className={cn(
          "flex items-center gap-4 px-5 py-4 rounded-2xl transition-all font-bold text-sm",
          pathname === '/settings' ? "bg-white/10 text-white" : "text-white/40 hover:text-white hover:bg-white/5"
        )}>
          <Settings className="w-5 h-5" />
          <span>Impostazioni</span>
        </Link>
      </div>
    </aside>
  );
}

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [userName, setUserName] = useState('Marco');

  const pageTitle = navItems.find(item => item.href === pathname)?.label || 'Dashboard';

  return (
    <header className="h-20 fixed top-0 right-0 left-64 bg-[#05040a]/30 backdrop-blur-2xl border-b border-white/5 flex items-center justify-between px-10 z-40">
      <div className="flex items-center gap-4">
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Quantaly / Cloud</span>
          <h2 className="text-xl font-black tracking-tight">{pageTitle}</h2>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
          <Sparkles className="w-4 h-4 text-accent animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Status: Nebula v2.4</span>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-3 hover:bg-white/5 p-1.5 pr-4 rounded-2xl transition-all outline-none border border-transparent hover:border-white/10">
            <div className="w-10 h-10 rounded-xl border-2 border-primary/30 p-0.5 overflow-hidden shadow-lg">
              <img src="https://picsum.photos/seed/student/200/200" className="w-full h-full rounded-lg object-cover" alt="User" />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-xs font-black text-white">{userName}</span>
              <span className="text-[9px] font-bold text-white/30 uppercase tracking-tighter">Student PRO</span>
            </div>
            <ChevronDown className="w-4 h-4 text-white/20 ml-1" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64 glass-card border-white/10 mt-4 p-3 animate-in fade-in zoom-in-95 duration-200">
            <DropdownMenuLabel className="px-4 py-3 flex flex-col">
              <span className="text-xs font-black">Marco Student</span>
              <span className="text-[10px] text-white/40 font-mono">marco.student@quantaly.it</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-white/5 my-2" />
            <DropdownMenuItem className="rounded-xl py-3 px-4 cursor-pointer focus:bg-primary/20 gap-3 group" onClick={() => router.push('/settings')}>
              <UserIcon className="w-4 h-4 text-white/40 group-hover:text-primary transition-colors" />
              <span className="font-bold text-sm">Il Mio Profilo</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-xl py-3 px-4 cursor-pointer focus:bg-primary/20 gap-3 group" onClick={() => router.push('/settings')}>
              <Settings className="w-4 h-4 text-white/40 group-hover:text-primary transition-colors" />
              <span className="font-bold text-sm">Preferenze AI</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/5 my-2" />
            <DropdownMenuItem className="rounded-xl py-3 px-4 cursor-pointer focus:bg-destructive/20 text-destructive gap-3 group" onClick={() => router.push('/login')}>
              <LogOut className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              <span className="font-bold text-sm">Chiudi Sessione</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}