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
  BookOpen
} from 'lucide-react';
import Link from 'next/link';

const tools = [
  {
    title: "Tutor AI",
    description: "Chatta con un tutor paziente che ti guida passo dopo passo.",
    icon: MessageSquare,
    color: "primary",
    href: "/tutor"
  },
  {
    title: "Simulatore Interrogazione",
    description: "Simula un esame orale partendo dai tuoi appunti.",
    icon: Zap,
    color: "accent",
    href: "/simulator"
  },
  {
    title: "Riassuntore PDF",
    description: "Genera riassunti strutturati da file PDF o testo.",
    icon: FileText,
    color: "primary",
    href: "/summarizer"
  },
  {
    title: "Flashcard Spaced Repetition",
    description: "Memorizza velocemente con l'algoritmo SM-2.",
    icon: BrainCircuit,
    color: "primary",
    href: "/flashcards"
  },
  {
    title: "Correttore Elaborati",
    description: "Analisi di grammatica, stile e coerenza del tuo testo.",
    icon: PenTool,
    color: "primary",
    href: "/checker"
  },
  {
    title: "Planner Studio AI",
    description: "Crea il tuo piano di studio personalizzato.",
    icon: Calendar,
    color: "primary",
    href: "/planner"
  },
  {
    title: "Problem Solver Math & Fisica",
    description: "Risolvi problemi complessi con passaggi dettagliati.",
    icon: Calculator,
    color: "primary",
    href: "/math"
  },
  {
    title: "Traduttore Grammaticale",
    description: "Traduci e impara le strutture della lingua.",
    icon: Languages,
    color: "primary",
    href: "/translator"
  },
  {
    title: "Mappe Concettuali",
    description: "Trasforma i tuoi testi in mappe visive interattive.",
    icon: Network,
    color: "primary",
    href: "/maps"
  },
  {
    title: "Analisi Stile di Studio",
    description: "Ottieni consigli basati sul tuo rendimento.",
    icon: BarChart3,
    color: "primary",
    href: "/analytics"
  },
  {
    title: "Quiz Multiplayer",
    description: "Sfida i tuoi amici in tempo reale.",
    icon: Users,
    color: "primary",
    href: "/quiz"
  },
  {
    title: "Analogie Personalizzate",
    description: "Impara concetti difficili con i tuoi interessi.",
    icon: Lightbulb,
    color: "primary",
    href: "/analogies"
  },
  {
    title: "Dizionario Contestuale",
    description: "Definizioni e etimologie in tempo reale.",
    icon: Search,
    color: "primary",
    href: "/dictionary"
  },
  {
    title: "Registro Voti",
    description: "Traccia i tuoi progressi e prevedi il finale.",
    icon: BookOpen,
    color: "primary",
    href: "/grades"
  },
  {
    title: "Pomodoro Intelligente",
    description: "Timer di studio con flash-quiz nelle pause.",
    icon: Timer,
    color: "primary",
    href: "/pomodoro"
  }
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Sidebar />
      <Navbar />
      
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-7xl mx-auto">
          <header className="mb-10 animate-slide-up">
            <h1 className="text-4xl font-extrabold tracking-tight mb-2">
              Pronto a studiare, <span className="text-primary neon-text">Marco?</span>
            </h1>
            <p className="text-white/60 text-lg">Seleziona uno strumento e inizia la tua sessione di studio intelligente.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <Link 
                key={tool.title} 
                href={tool.href}
                className="group p-6 glass-card hover:neon-border hover:neon-glow transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                    <tool.icon className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary transition-colors">{tool.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{tool.description}</p>
                <div className="mt-6 flex items-center text-xs font-bold uppercase tracking-wider text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Inizia ora →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}