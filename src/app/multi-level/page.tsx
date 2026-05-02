
"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Layers, Loader2, BookOpen, GraduationCap, Microscope } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { SYSTEM_PROMPTS } from '@/lib/ai-router';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

export default function MultiLevelPage() {
  const { generate, isGenerating } = useAI();
  const [concept, setConcept] = useState('');
  const [explanation, setExplanation] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!concept.trim() || isGenerating) return;
    setExplanation(null);

    try {
      const promptText = `Spiega il concetto di "${concept}" a tre diversi livelli di comprensione: 
      1) Un bambino di 10 anni (semplice e metaforico).
      2) Uno studente di scuola superiore (tecnico ma accessibile).
      3) Un esperto del settore (dettagliato e avanzato). 
      Separa i livelli con "1)", "2)", "3)".`;
      
      const result = await generate([
        { role: 'user', content: promptText }
      ], SYSTEM_PROMPTS.multiLevel);
      setExplanation(result);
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
              Spiegami <span className="text-primary neon-text italic">Tutto</span>
            </h1>
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest">Un concetto, tre livelli di comprensione. Dai 10 anni all'esperto.</p>
          </header>

          <div className="space-y-8 animate-slide-up">
            <div className="glass-card p-6 lg:p-10">
              <div className="relative flex flex-col lg:flex-row lg:items-center gap-6">
                <input 
                  type="text"
                  value={concept}
                  onChange={(e) => setConcept(e.target.value)}
                  placeholder="Cosa vuoi capire davvero?"
                  className="flex-1 bg-white/5 border-b-2 border-white/10 py-4 lg:py-6 text-xl lg:text-2xl font-bold outline-none focus:border-primary transition-all placeholder:text-white/10"
                />
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating || !concept.trim()}
                  className="flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white font-black rounded-2xl neon-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-50 text-[11px] uppercase tracking-widest"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Layers className="w-5 h-5" />}
                  Esplora Livelli
                </button>
              </div>
            </div>

            {explanation && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-up">
                {[
                  { title: 'Bambino (10y)', icon: BookOpen, color: 'text-amber-400' },
                  { title: 'Studente', icon: GraduationCap, color: 'text-primary' },
                  { title: 'Esperto', icon: Microscope, color: 'text-accent' }
                ].map((level, i) => {
                  const sections = explanation.split(/\d\)/);
                  const content = sections[i + 1] || 'Generazione in corso...';
                  return (
                    <div key={i} className="glass-card p-6 lg:p-8 border-white/5 hover:border-white/20 transition-all flex flex-col">
                      <div className={cn("flex items-center gap-3 mb-6 font-black uppercase tracking-widest text-[10px]", level.color)}>
                        <level.icon className="w-4 h-4" />
                        {level.title}
                      </div>
                      <p className="text-xs lg:text-sm text-white/70 leading-relaxed font-sans italic">
                        "{content.trim()}"
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
