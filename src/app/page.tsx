
"use client";

import React from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { 
  MessageSquare, 
  FileText, 
  BrainCircuit, 
  Calculator, 
  Zap,
  Lightbulb,
  ArrowRight,
  Sparkles,
  Search,
  Network,
  SearchCode,
  Layers,
  ListFilter,
  ShieldCheck,
  Share2,
  Cpu
} from 'lucide-react';
import Link from 'next/link';

const tools = [
  {
    title: "AI TUTOR",
    description: "Ti guida verso la soluzione senza svelartela subito. Privacy totale via GPU.",
    icon: MessageSquare,
    color: "primary",
    href: "/tutor",
    tag: "BROWSER AI"
  },
  {
    title: "SIMULATORE",
    description: "Interrogazioni orali realistiche basate sui tuoi testi con report finale.",
    icon: Zap,
    color: "primary",
    href: "/simulator",
    tag: "PRO"
  },
  {
    title: "RIASSUNTI",
    description: "Sintetizza capitoli infiniti in schemi pronti per essere studiati.",
    icon: FileText,
    color: "primary",
    href: "/summarizer"
  },
  {
    title: "MAPPE CONC.",
    description: "Trasforma testi in alberi logici visivi per un apprendimento immediato.",
    icon: Network,
    color: "accent",
    href: "/concept-maps"
  },
  {
    title: "TEACHER MODE",
    description: "Genera varianti speculari di verifiche dallo stesso materiale di studio.",
    icon: ListFilter,
    color: "primary",
    href: "/teacher-mode"
  },
  {
    title: "DEBUNKING",
    description: "Analizza testi e trova bias, punti deboli o opinioni non verificate.",
    icon: SearchCode,
    color: "primary",
    href: "/critical-analysis"
  },
  {
    title: "MULTI-LEVEL",
    description: "Spiega concetti difficili a 3 livelli: 10 anni, studente, esperto.",
    icon: Layers,
    color: "primary",
    href: "/multi-level"
  },
  {
    title: "FLASHCARDS",
    description: "Set di card interattive generate dai tuoi appunti per ripasso veloce.",
    icon: BrainCircuit,
    color: "primary",
    href: "/flashcards"
  },
  {
    title: "MATH HELP",
    description: "Risolve problemi di matematica spiegando il ragionamento logico.",
    icon: Calculator,
    color: "primary",
    href: "/math"
  }
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Sidebar />
      <Navbar />
      
      <main className="lg:pl-64 pt-20 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-10 max-w-6xl mx-auto space-y-10 lg:space-y-16">
          <header className="animate-slide-up space-y-4 pt-4 lg:pt-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 lg:px-4 lg:py-1.5 rounded-full bg-primary/10 border border-primary/30 text-[8px] lg:text-[9px] font-bold text-primary tracking-[0.2em] uppercase">
              <Sparkles className="w-3 h-3" />
              L'AI del futuro è nel tuo browser
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter leading-tight lg:leading-none">
              Potenzia il tuo <br className="hidden sm:block" />
              <span className="text-primary neon-text italic">apprendimento.</span>
            </h1>
            <p className="text-white/40 text-sm lg:text-lg max-w-xl leading-relaxed font-medium">
              Quantaly è lo studio AI Private-by-Design. Tutti i modelli girano sulla tua GPU locale per velocità e privacy totali.
            </p>
          </header>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {tools.map((tool, index) => (
              <Link 
                key={tool.title} 
                href={tool.href}
                className="group p-6 lg:p-8 glass-card animate-slide-up relative overflow-hidden"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="absolute top-0 right-0 p-4 translate-x-2 -translate-y-2 lg:group-hover:translate-x-0 lg:group-hover:translate-y-0 transition-all opacity-0 lg:group-hover:opacity-100">
                  <ArrowRight className="w-5 h-5 text-primary" />
                </div>
                
                <div className="flex items-center justify-between mb-6 lg:mb-8">
                  <div className="p-3 lg:p-4 rounded-xl lg:rounded-2xl bg-primary/10 border border-primary/20 text-primary transition-all neon-glow">
                    <tool.icon className="w-5 h-5 lg:w-6 lg:h-6" />
                  </div>
                  {tool.tag && (
                    <span className="px-2 py-0.5 rounded-lg bg-accent/20 border border-accent/40 text-[7px] lg:text-[8px] font-bold text-accent tracking-widest">
                      {tool.tag}
                    </span>
                  )}
                </div>
                
                <h3 className="text-lg lg:text-xl font-bold mb-2 text-white group-hover:text-primary transition-colors">{tool.title}</h3>
                <p className="text-white/40 text-[10px] lg:text-xs leading-relaxed mb-6">{tool.description}</p>
                
                <div className="flex items-center gap-3 text-[8px] lg:text-[9px] font-bold uppercase tracking-widest text-primary/40 group-hover:text-primary transition-colors">
                  Attiva Tool
                  <div className="h-px flex-1 bg-white/5 group-hover:bg-primary/30 transition-all" />
                </div>
              </Link>
            ))}
          </section>

          <footer className="pt-10 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 opacity-30 animate-slide-up pb-10">
            <div className="flex items-center gap-6 lg:gap-8">
              <span className="text-[8px] lg:text-[9px] font-bold uppercase tracking-widest flex items-center gap-2"><ShieldCheck className="w-3 h-3" /> GDPR Safe</span>
              <span className="text-[8px] lg:text-[9px] font-bold uppercase tracking-widest flex items-center gap-2"><Cpu className="w-3 h-3" /> WebGPU Powered</span>
            </div>
            <span className="text-[8px] lg:text-[9px] font-mono tracking-widest uppercase">Quantaly v4.5.1</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
