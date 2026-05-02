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
  Sparkles,
  Command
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
  { icon: BrainCircuit, label: 'Flashcard', href: '/flashcards' },
  { icon: Calculator, label: 'Math Core', href: '/math' },
  { icon: Languages, label: 'Linguistica', href: '/translator' },
  { icon: Users, label: 'Training Quiz', href: '/quiz' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 border-r border-white/5 bg-black/40 backdrop-blur-3xl flex flex-col z-50">
      <div className="p-10">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="w-12 h-12 rounded-2xl bg-primary neon-glow flex items-center justify-center transition-all group-hover:rotate-12 group-hover:scale-110">
            <Zap className="text-white w-7 h-7" fill="white" />
          </div>
          <span className="text-2xl font-black tracking-tighter neon-text">QUANTALY</span>
        </Link>
      </div>

      <nav className="flex-1 px-6 space-y-3 overflow-y-auto scrollbar-custom">
        <div className="px-4 py-2 text-[10px] font-black text-white/10 uppercase tracking-[0.4em]">Neural Pathways</div>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-500 group relative",
                isActive 
                  ? "bg-primary/15 text-primary border border-primary/20 neon-glow" 
                  : "text-white/30 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-5 h-5 transition-all", isActive ? "scale-110 text-primary" : "opacity-50 group-hover:opacity-100")} />
              <span className="font-black text-sm tracking-tight uppercase">{item.label}</span>
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-primary rounded-r-full shadow-[0_0_15px_rgba(139,92,246,1)]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-6">
        <Link href="/settings" className={cn(
          "flex items-center gap-4 px-6 py-5 rounded-2xl transition-all font-black text-sm uppercase tracking-widest",
          pathname === '/settings' ? "bg-white/10 text-white neon-glow" : "text-white/20 hover:text-white hover:bg-white/5"
        )}>
          <Settings className="w-5 h-5" />
          <span>Config</span>
        </Link>
      </div>
    </aside>
  );
}

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const pageTitle = navItems.find(item => item.href === pathname)?.label || 'Neural Hub';

  return (
    <header className="h-24 fixed top-0 right-0 left-64 bg-black/20 backdrop-blur-3xl border-b border-white/5 flex items-center justify-between px-12 z-40">
      <div className="flex items-center gap-6">
        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
          <Command className="w-5 h-5 text-white/40" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.5em]">System / Online</span>
          <h2 className="text-2xl font-black tracking-tighter uppercase">{pageTitle}</h2>
        </div>
      </div>
      
      <div className="flex items-center gap-8">
        <div className="hidden lg:flex items-center gap-3 px-6 py-2.5 rounded-2xl bg-primary/10 border border-primary/20">
          <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Nebula Engine Active</span>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-4 hover:bg-white/5 p-2 pr-6 rounded-3xl transition-all outline-none border border-transparent hover:border-white/10 group">
            <div className="w-12 h-12 rounded-2xl border-2 border-primary/30 p-0.5 overflow-hidden shadow-2xl transition-transform group-hover:scale-105">
              <img src="https://picsum.photos/seed/quantaly-user/200/200" className="w-full h-full rounded-xl object-cover" alt="User" />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-sm font-black text-white uppercase tracking-tight">Marco</span>
              <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em]">Super User</span>
            </div>
            <ChevronDown className="w-4 h-4 text-white/20 transition-transform group-data-[state=open]:rotate-180" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72 glass-card border-white/10 mt-6 p-4 animate-in fade-in zoom-in-95 duration-300">
            <DropdownMenuLabel className="px-4 py-4 flex flex-col gap-1">
              <span className="text-lg font-black tracking-tighter">MARCO STUDENT</span>
              <span className="text-[10px] text-white/30 font-mono tracking-widest uppercase">marco@quantaly.neural</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-white/5 my-3" />
            <DropdownMenuItem className="rounded-2xl py-4 px-5 cursor-pointer focus:bg-primary/20 gap-4 group" onClick={() => router.push('/settings')}>
              <UserIcon className="w-5 h-5 text-white/40 group-hover:text-primary transition-colors" />
              <span className="font-black text-xs uppercase tracking-widest">Neural Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-2xl py-4 px-5 cursor-pointer focus:bg-primary/20 gap-4 group" onClick={() => router.push('/settings')}>
              <Settings className="w-5 h-5 text-white/40 group-hover:text-primary transition-colors" />
              <span className="font-black text-xs uppercase tracking-widest">AI Parameters</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/5 my-3" />
            <DropdownMenuItem className="rounded-2xl py-4 px-5 cursor-pointer focus:bg-destructive/20 text-destructive gap-4 group" onClick={() => router.push('/login')}>
              <LogOut className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              <span className="font-black text-xs uppercase tracking-widest">Terminate Session</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}