"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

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
    <aside className="w-64 h-screen fixed left-0 top-0 border-r border-white/10 bg-[#0A0A0A] flex flex-col z-50">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary neon-glow flex items-center justify-center">
            <Zap className="text-white w-5 h-5" fill="white" />
          </div>
          <span className="text-xl font-extrabold tracking-tighter neon-text">QUANTALY</span>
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
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-primary/10 text-primary border border-primary/20 neon-glow" 
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-white/40 group-hover:text-white")} />
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <Link href="/settings" className="flex items-center gap-3 px-4 py-3 text-white/60 hover:text-white hover:bg-white/5 rounded-xl transition-all">
          <Settings className="w-5 h-5" />
          <span className="font-medium text-sm">Impostazioni</span>
        </Link>
      </div>
    </aside>
  );
}

export function Navbar() {
  return (
    <header className="h-16 fixed top-0 right-0 left-64 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-8 z-40">
      <div className="flex items-center gap-4">
        <h2 className="text-sm text-white/40 font-medium">Benvenuto, <span className="text-white">Marco</span></h2>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 rounded-full border border-primary/30 p-0.5">
          <img src="https://picsum.photos/seed/student/100/100" className="w-full h-full rounded-full object-cover" alt="User" />
        </div>
      </div>
    </header>
  );
}