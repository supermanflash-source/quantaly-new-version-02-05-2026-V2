"use client";

import React from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { 
  MessageSquare, FileText, BrainCircuit, Calculator, Zap,
  Sparkles, ArrowRight, Network, SearchCode, Layers,
  ListFilter, ShieldCheck, Share2, Cpu
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const tools = [
  { title: "AI TUTOR", description: "Guida interattiva senza svelare subito la soluzione.", icon: MessageSquare, href: "/tutor", tag: "BROWSER AI", usage: 85 },
  { title: "SIMULATORE", description: "Interrogazioni orali realistiche con report finale.", icon: Zap, href: "/simulator", tag: "PRO", usage: 45 },
  { title: "RIASSUNTI", description: "Sintetizza capitoli infiniti in schemi logici.", icon: FileText, href: "/summarizer", usage: 70 },
  { title: "MAPPE CONC.", description: "Trasforma testi in alberi logici visivi.", icon: Network, href: "/concept-maps", usage: 30 },
  { title: "TEACHER MODE", description: "Genera varianti speculari di verifiche.", icon: ListFilter, href: "/teacher-mode", usage: 15 },
  { title: "DEBUNKING", description: "Analizza testi e trova bias o fallacie logiche.", icon: SearchCode, href: "/critical-analysis", usage: 60 },
  { title: "MULTI-LEVEL", description: "Spiegazioni a 3 livelli: 10y, studente, esperto.", icon: Layers, href: "/multi-level", usage: 90 },
  { title: "FLASHCARDS", description: "Set interattivi generati dai tuoi appunti.", icon: BrainCircuit, href: "/flashcards", usage: 55 },
  { title: "MATH HELP", description: "Risolve problemi spiegando il ragionamento.", icon: Calculator, href: "/math", usage: 40 }
];

export default function Dashboard() {
  const triggerHaptic = () => {
    if ('vibrate' in navigator) navigator.vibrate(10);
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="lg:pl-64 pt-20 min-h-screen relative">
        <div className="p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto space-y-12 lg:space-y-20">
          
          <header className="space-y-6 pt-4 lg:pt-0 scanline-title">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-[9px] font-black text-primary tracking-[0.3em] uppercase"
            >
              <Sparkles className="w-3 h-3" />
              Neural Engine Active
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-none uppercase"
            >
              Benvenuto in <br />
              <span className="text-primary neon-text italic">QUANTALY</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-white/40 text-sm lg:text-xl max-w-2xl leading-relaxed font-bold uppercase tracking-tight"
            >
              Interfaccia neurale ottimizzata. Tutti i modelli girano localmente via WebGPU o tramite Cloud crittografato.
            </motion.p>
          </header>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.title}
                whileHover={{ scale: 1.02, rotateY: 2, rotateX: -2 }}
                whileTap={{ scale: 0.98 }}
                className="perspective-card"
              >
                <Link 
                  href={tool.href}
                  onClick={triggerHaptic}
                  className="group block welded-card p-8 lg:p-10 h-full overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-6 translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-all opacity-0 group-hover:opacity-100">
                    <ArrowRight className="w-6 h-6 text-primary" />
                  </div>
                  
                  <div className="flex items-center justify-between mb-10">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center transition-all group-hover:shadow-[0_0_20px_rgba(255,45,120,0.4)]">
                      <tool.icon className="w-7 h-7" />
                    </div>
                    {tool.tag && (
                      <span className="px-3 py-1 rounded-lg bg-accent/20 border border-accent/40 text-[8px] font-black text-accent tracking-[0.2em]">
                        {tool.tag}
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-xl lg:text-2xl font-black mb-3 text-white group-hover:text-primary transition-colors tracking-tighter uppercase">{tool.title}</h3>
                  <p className="text-white/40 text-xs leading-relaxed mb-10 font-bold uppercase tracking-tight">{tool.description}</p>
                  
                  {/* Integrated Progress Bar */}
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${tool.usage}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-primary shadow-[0_0_10px_#FF2D78]" 
                    />
                  </div>
                  
                  <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.3em] text-primary/40 group-hover:text-primary transition-colors">
                    Inizializza Modulo
                  </div>
                </Link>
              </motion.div>
            ))}
          </section>

          <footer className="pt-20 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-10 opacity-30 pb-16">
            <div className="flex items-center gap-10">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-500" /> Identity Verified</span>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-2"><Cpu className="w-4 h-4 text-primary" /> Neural Core 4.5</span>
            </div>
            <span className="text-[10px] font-mono tracking-[0.5em] uppercase font-black">Build_Final_4.5.1</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
