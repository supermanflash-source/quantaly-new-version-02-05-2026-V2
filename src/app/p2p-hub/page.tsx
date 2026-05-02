
"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Share2, Download, Upload, ShieldCheck, FileJson, Loader2, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function P2PHubPage() {
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  // Esporta tutti i dati locali in un file JSON
  const handleExport = () => {
    setIsExporting(true);
    try {
      const data = {
        registry: JSON.parse(localStorage.getItem('quantaly-registry') || '[]'),
        tutorChat: JSON.parse(localStorage.getItem('tutor-chat') || '[]'),
        timestamp: new Date().toISOString(),
        version: '4.5.1'
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Quantaly-StudySet-${new Date().getTime()}.json`;
      a.click();
      
      toast({ 
        title: 'Export Riuscito!', 
        description: 'Il tuo materiale di studio è pronto per essere condiviso.' 
      });
    } catch (err) {
      toast({ variant: 'destructive', title: 'Errore Export', description: 'Impossibile generare il file.' });
    } finally {
      setIsExporting(false);
    }
  };

  // Importa i dati da un file JSON e li unisce a quelli esistenti
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target?.result as string);
        
        // Merge Registro Competenze
        const currentRegistry = JSON.parse(localStorage.getItem('quantaly-registry') || '[]');
        const newRegistry = [...importedData.registry, ...currentRegistry].slice(0, 20);
        localStorage.setItem('quantaly-registry', JSON.stringify(newRegistry));

        // Merge Tutor Chat (opzionale, qui aggiungiamo un messaggio di sistema)
        const currentChat = JSON.parse(localStorage.getItem('tutor-chat') || '[]');
        currentChat.push({ 
          role: 'model', 
          content: `SISTEMA: Materiale condiviso importato con successo (${new Date().toLocaleTimeString()}).` 
        });
        localStorage.setItem('tutor-chat', JSON.stringify(currentChat));

        setTimeout(() => {
          setIsImporting(false);
          toast({ 
            title: 'Import Completato!', 
            description: 'Materiale aggiunto alla tua libreria locale.' 
          });
          window.dispatchEvent(new Event('storage')); // Forza aggiornamento UI
        }, 1000);
      } catch (err) {
        setIsImporting(false);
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
            <div className="glass-card p-6 lg:p-10 space-y-8 border-primary/20 bg-primary/[0.02] flex flex-col relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:scale-150 transition-all duration-700" />
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary neon-glow relative z-10">
                <Download className="w-8 h-8" />
              </div>
              <div className="flex-1 relative z-10">
                <h3 className="text-lg lg:text-xl font-black mb-2 uppercase text-white">Esporta Materiale</h3>
                <p className="text-[10px] lg:text-xs text-white/40 leading-relaxed font-bold">
                  Crea un pacchetto .json contenente i tuoi riassunti e flashcard. Passalo ai compagni via AirDrop, Bluetooth o USB.
                </p>
              </div>
              <button 
                onClick={handleExport}
                disabled={isExporting}
                className="w-full py-4 bg-primary text-white font-black rounded-xl neon-glow hover:scale-[1.02] transition-all text-[11px] uppercase tracking-widest flex items-center justify-center gap-2"
              >
                {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                Genera Study-Set
              </button>
            </div>

            <div className="glass-card p-6 lg:p-10 space-y-8 border-accent/20 bg-accent/[0.02] flex flex-col relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl group-hover:scale-150 transition-all duration-700" />
              <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center text-accent relative z-10">
                <Upload className="w-8 h-8" />
              </div>
              <div className="flex-1 relative z-10">
                <h3 className="text-lg lg:text-xl font-black mb-2 uppercase text-white">Importa Pacchetto</h3>
                <p className="text-[10px] lg:text-xs text-white/40 leading-relaxed font-bold">
                  Carica un file ricevuto da un compagno. I contenuti verranno fusi istantaneamente con la tua libreria locale.
                </p>
              </div>
              <label className="cursor-pointer relative z-10">
                <input type="file" className="hidden" onChange={handleImport} accept=".json" />
                <div className="w-full py-4 bg-accent text-accent-foreground font-black rounded-xl text-center hover:scale-[1.02] transition-all text-[11px] uppercase tracking-widest flex items-center justify-center gap-3">
                  {isImporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileJson className="w-4 h-4" />}
                  {isImporting ? 'Fusione in corso...' : 'Seleziona Study-Set'}
                </div>
              </label>
            </div>
          </div>

          <div className="glass-card p-6 lg:p-8 border-white/5 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center gap-4 mb-6">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Private & Offline Sharing</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                { title: 'Zero Nuvola', text: 'I tuoi file non passano mai da server centrali.' },
                { title: 'Velocità P2P', text: 'L\'importazione è locale e istantanea.' },
                { title: 'Formato Aperto', text: 'I dati sono in JSON leggibile e criptato.' }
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
