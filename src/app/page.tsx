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
  Search
} from 'lucide-react';
import Link from 'next/link';

const tools = [
  {
    title: "AI TUTOR",
    description: "Ti guida verso la soluzione dei tuoi problemi senza svelartela subito.",
    icon: MessageSquare,
    color: "primary",
    href: "/tutor",
    tag: "LIVE"
  },
  {
    title: "SIMULATORE",
    description: "Inizia un'interrogazione orale basata sui tuoi appunti e ricevi un report.",
    icon: Zap,
    color: "accent",
    href: "/simulator",
    tag: "PRO"
  },
  {
    title: "RIASSUNTI",
    description: "Sintetizza capitoli di libri o PDF complessi in pochi secondi.",
    icon: FileText,
    color: "primary",
    href: "/summarizer"
  },
  {
    title: "FLASHCARDS",
    description: "Trasforma i tuoi testi in card per studiare con la ripetizione spaziata.",
    icon: BrainCircuit,
    color: "primary",
    href: "/flashcards"
  },
  {
    title: "MATH HELP",
    description: "Risolve problemi di matematica e fisica spiegandoti ogni singolo passaggio.",
    icon: Calculator,
    color: "primary",
    href: "/math"
  },
  {
    title: "ANALOGIE",
    description: "Spiega concetti difficili usando esempi tratti dai tuoi hobby e interessi.",
    icon: Lightbulb,
    color: "primary",
    href: "/analogies"
  }
];

export default function Dashboard() {
  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="pl-64 pt-20 min-h-screen">
        <div className="p-10 max-w-6xl mx-auto space-y-16">
          <header className="animate-slide-up space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-[9px] font-bold text-primary tracking-[0.2em] uppercase">
              <Sparkles className="w-3 h-3" />
              Il tuo compagno di studio intelligente
            </div>
            <h1 className="text-5xl font-black tracking-tighter leading-none">
              Studia meno, <br />
              <span className="text-primary neon-text italic">impara meglio.</span>
            </h1>
            <p className="text-white/40 text-lg max-w-xl leading-relaxed font-medium">
              Benvenuto su Quantaly. Qui trovi tutti gli strumenti per potenziare il tuo studio con l'AI che gira direttamente sul tuo computer.
            </p>
            
            <div className="relative max-w-lg group pt-4">
              <Search className="absolute left-6 top-[calc(50%+8px)] -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Cerca uno strumento o un appunt..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 outline-none focus:border-primary transition-all font-bold uppercase text-[10px] tracking-widest"
              />
            </div>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <Link 
                key={tool.title} 
                href={tool.href}
                className="group p-8 glass-card animate-slide-up relative overflow-hidden"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="absolute top-0 right-0 p-4 translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-all opacity-0 group-hover:opacity-100">
                  <ArrowRight className="w-5 h-5 text-primary" />
                </div>
                
                <div className="flex items-center justify-between mb-8">
                  <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 text-primary group-hover:scale-105 transition-all">
                    <tool.icon className="w-6 h-6" />
                  </div>
                  {tool.tag && (
                    <span className="px-2 py-0.5 rounded-lg bg-accent/20 border border-accent/40 text-[8px] font-bold text-accent tracking-widest">
                      {tool.tag}
                    </span>
                  )}
                </div>
                
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary transition-colors">{tool.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed mb-6">{tool.description}</p>
                
                <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-widest text-primary/40 group-hover:text-primary transition-colors">
                  Inizia ora
                  <div className="h-px flex-1 bg-white/5 group-hover:bg-primary/30 transition-all" />
                </div>
              </Link>
            ))}
          </section>

          <footer className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 opacity-30 animate-slide-up">
            <div className="flex items-center gap-8">
              <span className="text-[9px] font-bold uppercase tracking-widest hover:text-primary cursor-pointer transition-colors">Privacy</span>
              <span className="text-[9px] font-bold uppercase tracking-widest hover:text-primary cursor-pointer transition-colors">Termini</span>
              <span className="text-[9px] font-bold uppercase tracking-widest hover:text-primary cursor-pointer transition-colors">AI Locale</span>
            </div>
            <span className="text-[9px] font-mono tracking-widest uppercase">Quantaly v4.1</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
