"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Network, Loader2, Share2, ZoomIn, ZoomOut, Sparkles } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { SYSTEM_PROMPTS } from '@/lib/ai-router';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function ConceptMapsPage() {
  const { generate, isGenerating } = useAI();
  const [text, setText] = useState('');
  const [mapData, setMapData] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!text.trim() || isGenerating) return;
    setMapData(null);

    try {
      const result = await generate([
        { role: 'user', content: `Crea una mappa concettuale gerarchica da questo testo:\n\n${text}` }
      ], SYSTEM_PROMPTS.conceptMap);
      setMapData(result);
    } catch (error: any) {
      toast({ 
        variant: 'destructive', 
        title: 'Motore AI non pronto', 
        description: 'Attiva l\'AI locale o inserisci una chiave Groq nelle Impostazioni.' 
      });
    }
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="lg:pl-64 pt-20 min-h-screen">
        <div className="p-4 lg:p-8 max-w-5xl mx-auto space-y-10">
          <header className="animate-slide-up">
            <h1 className="text-2xl lg:text-3xl font-black tracking-tight mb-2 uppercase">
              Mappe <span className="text-accent neon-text">Concettuali</span>
            </h1>
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest">Trasforma testi complessi in strutture logiche visive. Ideale per DSA e apprendimento veloce.</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 animate-slide-up">
            <div className="lg:col-span-4 space-y-6">
              <div className="glass-card p-6">
                <label className="block text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-4">Input Testuale</label>
                <textarea 
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Incolla il testo per mappare le idee..."
                  className="w-full h-48 lg:h-64 bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-accent transition-all resize-none mb-6 text-xs"
                />
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating || !text.trim()}
                  className="w-full flex items-center justify-center gap-3 py-4 bg-accent text-accent-foreground font-black rounded-xl hover:scale-[1.02] transition-all disabled:opacity-50 text-[11px] uppercase"
                >
                  {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Network className="w-4 h-4" />}
                  Genera Albero Logico
                </button>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="glass-card h-full min-h-[400px] lg:min-h-[500px] p-6 lg:p-8 border-accent/20 relative overflow-hidden flex flex-col">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3 text-accent">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em]">Mappa Visualizzata</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-white/5 rounded-lg text-white/40"><ZoomIn className="w-4 h-4" /></button>
                    <button className="p-2 hover:bg-white/5 rounded-lg text-white/40"><ZoomOut className="w-4 h-4" /></button>
                    <button className="p-2 hover:bg-white/5 rounded-lg text-white/40"><Share2 className="w-4 h-4" /></button>
                  </div>
                </div>

                <div className="flex-1 bg-black/20 rounded-2xl p-4 lg:p-8 border border-white/5 font-mono text-[10px] lg:text-xs overflow-auto">
                  {mapData ? (
                    <div className="animate-slide-up">
                      {mapData.split('\n').map((line, i) => {
                        const depth = line.search(/\S/);
                        if (line.trim() === '') return null;
                        return (
                          <div key={i} className="flex items-center gap-3 lg:gap-4 mb-3" style={{ paddingLeft: `${depth * 15}px` }}>
                            {depth > 0 && <div className="w-3 lg:w-4 h-px bg-accent/30" />}
                            <div className={cn(
                              "px-3 lg:px-4 py-2 rounded-lg border",
                              depth === 0 ? "bg-accent text-accent-foreground font-black border-accent" : "bg-white/5 border-white/10 text-white/70"
                            )}>
                              {line.trim()}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-white/10 opacity-50 py-10">
                      <Network className="w-12 h-12 lg:w-16 lg:h-16 mb-4" />
                      <p className="text-[10px] font-black uppercase tracking-[0.3em]">Nessuna mappa generata</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}