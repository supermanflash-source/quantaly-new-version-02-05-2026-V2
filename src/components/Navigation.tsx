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
  Calendar, 
  BarChart3, 
  Settings,
  Users,
  Timer,
  Zap,
  LogOut,
  User as UserIcon,
  ChevronDown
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
  { icon: Calendar, label: 'Planner', href: '/planner' },
  { icon: Timer, label: 'Pomodoro', href: '/pomodoro' },
  { icon: Users, label: 'Quiz', href: '/quiz' },
  { icon: BarChart3, label: 'Voti', href: '/grades' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 border-r border-white/5 bg-[#05040a]/50 backdrop-blur-xl flex flex-col z-50">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary neon-glow flex items-center justify-center">
            <Zap className="text-white w-5 h-5" fill="white" />
          </div>
          <span className="text-xl font-black tracking-tighter neon-text">QUANTALY</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto scrollbar-custom">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
                isActive 
                  ? "bg-primary/15 text-primary border border-primary/20 neon-glow" 
                  : "text-white/40 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-primary" : "text-white/20 group-hover:text-white")} />
              <span className="font-semibold text-sm tracking-wide">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <Link href="/settings" className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
          pathname === '/settings' ? "bg-white/10 text-white" : "text-white/40 hover:text-white hover:bg-white/5"
        )}>
          <Settings className="w-5 h-5" />
          <span className="font-semibold text-sm">Impostazioni</span>
        </Link>
      </div>
    </aside>
  );
}

export function Navbar() {
  const router = useRouter();

  return (
    <header className="h-16 fixed top-0 right-0 left-64 bg-[#05040a]/40 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-8 z-40">
      <div className="flex items-center gap-4">
        <h2 className="text-sm text-white/40 font-semibold tracking-wide uppercase">Quantaly <span className="text-white/20 ml-2">/</span> <span className="text-white ml-2">Dashboard</span></h2>
      </div>
      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-3 hover:bg-white/5 p-1 pr-3 rounded-full transition-all outline-none">
            <div className="w-8 h-8 rounded-full border border-primary/30 p-0.5 overflow-hidden">
              <img src="https://picsum.photos/seed/student/100/100" className="w-full h-full rounded-full object-cover" alt="User" />
            </div>
            <span className="text-xs font-bold text-white/80">Marco</span>
            <ChevronDown className="w-3 h-3 text-white/40" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 glass-card border-white/10 mt-2 p-2">
            <DropdownMenuLabel className="text-xs font-bold text-white/40 uppercase tracking-widest px-3 py-2">Account</DropdownMenuLabel>
            <DropdownMenuItem className="rounded-lg py-2 cursor-pointer focus:bg-primary/20" onClick={() => router.push('/settings')}>
              <UserIcon className="w-4 h-4 mr-2" />
              Profilo
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-lg py-2 cursor-pointer focus:bg-primary/20" onClick={() => router.push('/settings')}>
              <Settings className="w-4 h-4 mr-2" />
              Impostazioni
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/5 mx-2" />
            <DropdownMenuItem className="rounded-lg py-2 cursor-pointer focus:bg-destructive/20 text-destructive" onClick={() => router.push('/login')}>
              <LogOut className="w-4 h-4 mr-2" />
              Esci
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}