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
      
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-5xl mx-auto space-y-10">
          <header className="animate-slide-up flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-black tracking-tight mb-2 uppercase">
                Registro <span className="text-accent neon-text">Competenze</span>
              </h1>
              <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                <ShieldCheck className="w-3 h-3 text-accent" /> Privacy Totale: i dati restano nel tuo browser.
              </p>
            </div>
            <div className="flex gap-4">
              <button onClick={exportData} className="flex items-center gap-2 p-3 glass-card border-none hover:bg-white/5 transition-all text-[10px] font-bold uppercase tracking-widest text-white/40">
                <Download className="w-3 h-3" /> Export JSON
              </button>
              <button onClick={clearRegistry} className="flex items-center gap-2 p-3 glass-card border-none hover:bg-destructive/10 text-destructive/40 hover:text-destructive transition-all text-[10px] font-bold uppercase tracking-widest">
                <Trash2 className="w-3 h-3" /> Pulisci Tutto
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-slide-up">
            <div className="lg:col-span-8 space-y-4">
              {registry.length > 0 ? (
                registry.map((item, i) => (
                  <div key={i} className="glass-card p-6 flex items-center justify-between group hover:border-accent/30">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-black text-sm uppercase tracking-tight">{item.tool}</h3>
                        <p className="text-[10px] text-white/30 uppercase font-mono">{item.date} — {item.content}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/10 group-hover:text-accent transition-all" />
                  </div>
                ))
              ) : (
                <div className="glass-card p-12 text-center opacity-30">
                  <History className="w-12 h-12 mx-auto mb-4" />
                  <p className="text-[10px] font-black uppercase tracking-widest">Nessuna attività registrata ancora</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="glass-card p-8 space-y-6 border-accent/20">
                <div className="flex items-center gap-3 text-accent font-black uppercase tracking-widest text-[11px]">
                  <Trophy className="w-5 h-5" />
                  Livello Apprendimento
                </div>
                <div className="space-y-4">
                  {[
                    { label: 'Analisi Critica', progress: 85, color: 'bg-primary' },
                    { label: 'Matematica', progress: 45, color: 'bg-accent' },
                    { label: 'Comprensione Testo', progress: 70, color: 'bg-blue-500' }
                  ].map((stat, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest text-white/40">
                        <span>{stat.label}</span>
                        <span>{stat.progress}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className={cn("h-full", stat.color)} style={{ width: `${stat.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card p-8 bg-accent/[0.02] border-accent/10">
                <p className="text-[9px] font-black text-accent uppercase tracking-[0.2em] mb-3">Private by Design</p>
                <p className="text-[10px] text-white/40 leading-relaxed font-sans">
                  Il tuo Registro Competenze non viene mai caricato su server esterni. Nemmeno gli sviluppatori di Quantaly possono vedere cosa studi. Sei tu l'unico proprietario dei tuoi dati.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}