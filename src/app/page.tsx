"use client";

import React from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { 
  MessageSquare, 
  FileText, 
  BrainCircuit, 
  Calculator, 
  Languages, 
  Calendar, 
  BarChart3, 
  Users,
  Timer,
  Zap,
  PenTool,
  Network,
  Lightbulb,
  Search,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

const tools = [
  {
    title: "Tutor AI",
    description: "Chatta con un tutor paziente che ti guida passo dopo passo senza svelarti subito la soluzione.",
    icon: MessageSquare,
    color: "primary",
    href: "/tutor",
    tag: "POPULAR"
  },
  {
    title: "Simulatore Interrogazione",
    description: "Carica i tuoi appunti e simula un esame orale completo con report finale dei voti.",
    icon: Zap,
    color: "accent",
    href: "/simulator",
    tag: "PRO"
  },
  {
    title: "Riassuntore PDF",
    description: "Trasforma lunghi documenti PDF in riassunti strutturati pronti per lo studio.",
    icon: FileText,
    color: "primary",
    href: "/summarizer"
  },
  {
    title: "Flashcard Generator",
    description: "Genera automaticamente flashcard dai tuoi testi per la memorizzazione a lungo termine.",
    icon: BrainCircuit,
    color: "primary",
    href: "/flashcards"
  },
  {
    title: "Problem Solver",
    description: "Risolvi equazioni e problemi di fisica con spiegazioni dettagliate in LaTeX.",
    icon: Calculator,
    color: "primary",
    href: "/math"
  },
  {
    title: "Analogie Personalizzate",
    description: "Concetti difficili spiegati tramite i tuoi hobby (es: spiegare il DNA tramite il gaming).",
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
      
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-7xl mx-auto space-y-12">
          <header className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary tracking-[0.2em] uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Sessione Attiva: Marco
            </div>
            <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
              Pronto a superare <br />il prossimo <span className="text-primary neon-text italic">esame?</span>
            </h1>
            <p className="text-white/40 text-lg max-w-2xl leading-relaxed">
              Scegli uno dei tuoi assistenti AI specializzati per iniziare. Ogni strumento è ottimizzato per massimizzare la tua produttività e comprensione.
            </p>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <Link 
                key={tool.title} 
                href={tool.href}
                className="group p-8 glass-card hover:neon-border animate-slide-up relative overflow-hidden"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="absolute top-0 right-0 p-4 translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-all opacity-0 group-hover:opacity-100">
                  <ArrowRight className="w-6 h-6 text-primary" />
                </div>
                
                <div className="flex items-center justify-between mb-8">
                  <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 text-primary group-hover:scale-110 transition-transform">
                    <tool.icon className="w-7 h-7" />
                  </div>
                  {tool.tag && (
                    <span className="px-2 py-0.5 rounded-md bg-accent/20 border border-accent/30 text-[9px] font-black text-accent tracking-tighter">
                      {tool.tag}
                    </span>
                  )}
                </div>
                
                <h3 className="text-2xl font-black mb-3 text-white group-hover:text-primary transition-colors">{tool.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-6">{tool.description}</p>
                
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary/60 group-hover:text-primary transition-colors">
                  Configura e Avvia
                  <div className="h-px flex-1 bg-primary/10 group-hover:bg-primary/30 transition-all" />
                </div>
              </Link>
            ))}
          </section>

          <footer className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 opacity-30 animate-slide-up" style={{ animationDelay: '400ms' }}>
            <div className="flex items-center gap-6">
              <span className="text-xs font-bold uppercase tracking-widest">Integrità Accademica</span>
              <span className="text-xs font-bold uppercase tracking-widest">Privacy Policy</span>
              <span className="text-xs font-bold uppercase tracking-widest">AI Ethics</span>
            </div>
            <span className="text-xs font-mono">Quantaly v2.4.0-nebula</span>
          </footer>
        </div>
      </main>
    </div>
  );
}