
"use client";

import React, { useState, useEffect } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { ShieldCheck, History, Trash2, Download, CheckCircle2, Trophy, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

interface RegistryItem {
  tool: string;
  date: string;
  content: string;
}

export default function CompetenceRegistryPage() {
  const [registry, setRegistry] = useState<RegistryItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('quantaly-registry');
    if (saved) {
      setRegistry(JSON.parse(saved));
    }
  }, []);

  const clearRegistry = () => {
    if (confirm('Vuoi cancellare la cronologia locale? Questa azione è irreversibile.')) {
      localStorage.removeItem('quantaly-registry');
      setRegistry([]);
      toast({ title: 'Cronologia Reset', description: 'Tutti i dati locali sono stati eliminati.' });
    }
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(registry, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quantaly-export-${new Date().getTime()}.json`;
    a.click();
    toast({ title: 'Export Completato', description: 'I tuoi dati sono stati scaricati.' });
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="lg:pl-64 pt-20 min-h-screen">
        <div className="p-4 lg:p-8 max-w-5xl mx-auto space-y-10">
          <header className="animate-slide-up flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-black tracking-tight mb-2 uppercase">
                Registro <span className="text-accent neon-text italic">Competenze</span>
              </h1>
              <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                <ShieldCheck className="w-3 h-3 text-accent" /> Privacy Totale: i dati restano nel tuo browser.
              </p>
            </div>
            <div className="flex gap-4">
              <button onClick={exportData} className="flex-1 lg:flex-none flex items-center justify-center gap-2 p-3 lg:p-4 glass-card border-none hover:bg-white/5 transition-all text-[9px] font-black uppercase tracking-widest text-white/40">
                <Download className="w-3 h-3" /> Export JSON
              </button>
              <button onClick={clearRegistry} className="flex-1 lg:flex-none flex items-center justify-center gap-2 p-3 lg:p-4 glass-card border-none hover:bg-destructive/10 text-destructive/40 hover:text-destructive transition-all text-[9px] font-black uppercase tracking-widest">
                <Trash2 className="w-3 h-3" /> Pulisci
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 animate-slide-up">
            <div className="lg:col-span-8 space-y-4">
              {registry.length > 0 ? (
                registry.map((item, i) => (
                  <div key={i} className="glass-card p-4 lg:p-6 flex items-center justify-between group hover:border-accent/30 transition-all">
                    <div className="flex items-center gap-4 lg:gap-6">
                      <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-black text-xs lg:text-sm uppercase tracking-tight text-white">{item.tool}</h3>
                        <p className="text-[9px] text-white/30 uppercase font-mono">{item.date} — {item.content}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/10 group-hover:text-accent transition-all" />
                  </div>
                ))
              ) : (
                <div className="glass-card p-12 text-center opacity-30">
                  <History className="w-12 h-12 mx-auto mb-4" />
                  <p className="text-[10px] font-black uppercase tracking-widest">Nessuna attività registrata</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="glass-card p-6 lg:p-8 space-y-6 border-accent/20">
                <div className="flex items-center gap-3 text-accent font-black uppercase tracking-widest text-[10px]">
                  <Trophy className="w-5 h-5" />
                  Skill Level
                </div>
                <div className="space-y-4">
                  {[
                    { label: 'Analisi Critica', progress: 85, color: 'bg-primary' },
                    { label: 'Matematica', progress: 45, color: 'bg-accent' },
                    { label: 'Comprensione Testo', progress: 70, color: 'bg-blue-500' }
                  ].map((stat, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-[8px] font-black uppercase tracking-widest text-white/40">
                        <span>{stat.label}</span>
                        <span>{stat.progress}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className={cn("h-full transition-all duration-1000", stat.color)} style={{ width: `${stat.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card p-6 lg:p-8 bg-accent/[0.02] border-accent/10">
                <p className="text-[9px] font-black text-accent uppercase tracking-[0.2em] mb-3">Private by Design</p>
                <p className="text-[10px] text-white/40 leading-relaxed font-sans font-bold">
                  Il tuo Registro Competenze non viene mai caricato su server esterni. Sei tu l'unico proprietario dei tuoi dati di studio.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
