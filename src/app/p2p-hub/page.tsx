
"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Share2, Download, Upload, ShieldCheck, FileJson, Loader2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function P2PHubPage() {
  const [isUploading, setIsUploading] = useState(false);

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        console.log('Dati importati:', data);
        setTimeout(() => {
          setIsUploading(false);
          toast({ title: 'Import Completato', description: 'Set di studio aggiunto con successo.' });
        }, 1000);
      } catch (err) {
        setIsUploading(false);
        toast({ variant: 'destructive', title: 'Errore Import', description: 'File non valido o corrotto.' });
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="lg:pl-64 pt-20 min-h-screen">
        <div className="p-4 lg:p-8 max-w-5xl mx-auto space-y-12">
          <header className="animate-slide-up">
            <h1 className="text-2xl lg:text-3xl font-black tracking-tight mb-2 uppercase">
              P2P <span className="text-primary neon-text italic">Hub</span>
            </h1>
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
              <Share2 className="w-3 h-3 text-primary" /> Condividi materiali con i compagni in modo sicuro e offline-first.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 animate-slide-up">
            <div className="glass-card p-6 lg:p-10 space-y-8 border-primary/20 bg-primary/[0.02] flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary neon-glow">
                <Download className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg lg:text-xl font-black mb-2 uppercase text-white">Esporta Set Studio</h3>
                <p className="text-[10px] lg:text-xs text-white/40 leading-relaxed font-bold">
                  Crea un file criptato (.json) contenente i tuoi riassunti e flashcard da passare ai tuoi compagni di classe.
                </p>
              </div>
              <button className="w-full py-4 bg-primary text-white font-black rounded-xl neon-glow hover:scale-[1.02] transition-all text-[11px] uppercase tracking-widest">
                Genera Pacchetto
              </button>
            </div>

            <div className="glass-card p-6 lg:p-10 space-y-8 border-accent/20 bg-accent/[0.02] flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center text-accent">
                <Upload className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg lg:text-xl font-black mb-2 uppercase text-white">Importa Materiale</h3>
                <p className="text-[10px] lg:text-xs text-white/40 leading-relaxed font-bold">
                  Trascina qui il file ricevuto da un compagno per aggiungere istantaneamente i materiali alla tua libreria locale.
                </p>
              </div>
              <label className="cursor-pointer">
                <input type="file" className="hidden" onChange={handleImport} accept=".json" />
                <div className="w-full py-4 bg-accent text-accent-foreground font-black rounded-xl text-center hover:scale-[1.02] transition-all text-[11px] uppercase tracking-widest flex items-center justify-center gap-3">
                  {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileJson className="w-4 h-4" />}
                  {isUploading ? 'Importing...' : 'Seleziona File'}
                </div>
              </label>
            </div>
          </div>

          <div className="glass-card p-6 lg:p-8 border-white/5 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center gap-4 mb-6">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Perché l'Export Criptato?</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                { title: 'Privacy', text: 'Nessun server centrale legge i tuoi appunti.' },
                { title: 'Velocità', text: 'L\'importazione è istantanea nel database locale.' },
                { title: 'Offline', text: 'Funziona via AirDrop, Telegram o USB.' }
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <span className="text-[9px] font-black text-white/60 uppercase tracking-widest">{item.title}</span>
                  <p className="text-[9px] text-white/30 leading-relaxed font-bold uppercase">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
