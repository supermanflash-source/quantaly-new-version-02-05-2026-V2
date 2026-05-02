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
    description: "Algoritmi di apprendimento attivo che non svelano la soluzione ma potenziano il tuo ragionamento.",
    icon: MessageSquare,
    color: "primary",
    href: "/tutor",
    tag: "HYPER"
  },
  {
    title: "ORAL SIMULATOR",
    description: "Analisi semantica dei tuoi appunti per simulare esami reali con report di valutazione neurale.",
    icon: Zap,
    color: "accent",
    href: "/simulator",
    tag: "PRO"
  },
  {
    title: "PDF SMART CORE",
    description: "Compressione strutturata di documenti complessi in riassunti logici pronti per la memoria.",
    icon: FileText,
    color: "primary",
    href: "/summarizer"
  },
  {
    title: "SPACED REPETITION",
    description: "Generazione di flashcard basate sull'oblio logaritmico per una memorizzazione eterna.",
    icon: BrainCircuit,
    color: "primary",
    href: "/flashcards"
  },
  {
    title: "MATH SOLVER",
    description: "Risoluzione di sistemi complessi con visualizzazione KaTeX e spiegazione assiomatica.",
    icon: Calculator,
    color: "primary",
    href: "/math"
  },
  {
    title: "ANALOGY ENGINE",
    description: "Spiegazioni basate sul cross-mapping tra concetti accademici e i tuoi interessi personali.",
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
      
      <main className="pl-64 pt-24 min-h-screen">
        <div className="p-12 max-w-7xl mx-auto space-y-20">
          <header className="animate-slide-up space-y-6">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-primary/10 border border-primary/30 text-[10px] font-black text-primary tracking-[0.4em] uppercase">
              <Sparkles className="w-3 h-3 animate-pulse" />
              Neural Link Established: User-01
            </div>
            <h1 className="text-7xl font-black tracking-tighter leading-none">
              Evolvi il tuo <br />
              <span className="text-primary neon-text italic">Apprendimento.</span>
            </h1>
            <p className="text-white/40 text-xl max-w-2xl leading-relaxed font-medium">
              Quantaly non è un semplice strumento, è un moltiplicatore cognitivo. Accedi ai motori AI per dominare la tua preparazione accademica.
            </p>
            
            <div className="relative max-w-xl group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Cerca un modulo o un appunt..."
                className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 pl-16 pr-8 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-bold uppercase text-xs tracking-widest"
              />
            </div>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tools.map((tool, index) => (
              <Link 
                key={tool.title} 
                href={tool.href}
                className="group p-10 glass-card animate-slide-up relative overflow-hidden"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="absolute top-0 right-0 p-6 translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-all opacity-0 group-hover:opacity-100">
                  <ArrowRight className="w-8 h-8 text-primary" />
                </div>
                
                <div className="flex items-center justify-between mb-10">
                  <div className="p-5 rounded-[2rem] bg-primary/10 border border-primary/20 text-primary group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <tool.icon className="w-8 h-8" />
                  </div>
                  {tool.tag && (
                    <span className="px-3 py-1 rounded-lg bg-accent/20 border border-accent/40 text-[9px] font-black text-accent tracking-[0.2em]">
                      {tool.tag}
                    </span>
                  )}
                </div>
                
                <h3 className="text-3xl font-black mb-4 text-white tracking-tighter group-hover:text-primary transition-colors">{tool.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-8 font-medium">{tool.description}</p>
                
                <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-primary/40 group-hover:text-primary transition-colors">
                  Inizializza Modulo
                  <div className="h-px flex-1 bg-white/5 group-hover:bg-primary/30 transition-all" />
                </div>
              </Link>
            ))}
          </section>

          <footer className="pt-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-10 opacity-30 animate-slide-up" style={{ animationDelay: '600ms' }}>
            <div className="flex items-center gap-10">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] hover:text-primary cursor-pointer transition-colors">Cognitive Ethics</span>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] hover:text-primary cursor-pointer transition-colors">Privacy Neural Link</span>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] hover:text-primary cursor-pointer transition-colors">AI Core 3.0</span>
            </div>
            <span className="text-[10px] font-mono tracking-widest uppercase">Quantaly OS v4.0.0-PRO</span>
          </footer>
        </div>
      </main>
    </div>
  );
}