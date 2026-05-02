
"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Lightbulb, Loader2, Sparkles, Plus } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { SYSTEM_PROMPTS } from '@/lib/ai-router';
import { toast } from '@/hooks/use-toast';

export default function AnalogiesPage() {
  const { generate, isGenerating } = useAI();
  const [concept, setConcept] = useState('');
  const [interests, setInterests] = useState(['coding', 'basket', 'gaming']);
  const [explanation, setExplanation] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!concept.trim() || isGenerating) return;
    setExplanation(null);

    try {
      const promptText = `Spiega il concetto di "${concept}" usando un'analogia basata su questi interessi: ${interests.join(', ')}. L'obiettivo è rendere il concetto semplice e memorabile.`;
      
      const result = await generate([
        { role: 'user', content: promptText }
      ], SYSTEM_PROMPTS.analogies);
      setExplanation(result);
    } catch (error: any) {
      toast({ 
        variant: 'destructive', 
        title: 'Motore AI non pronto', 
        description: 'Attiva l\'AI locale o inserisci una chiave Groq nelle Impostazioni.' 
      });
    }
  };

  const addInterest = () => {
    const newInt = prompt("Aggiungi un nuovo interesse (es: musica, calcio):");
    if (newInt && !interests.includes(newInt)) {
      setInterests([...interests, newInt]);
    }
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="lg:pl-64 pt-20 min-h-screen">
        <div className="p-4 lg:p-8 max-w-4xl mx-auto space-y-10">
          <header className="animate-slide-up">
            <h1 className="text-2xl lg:text-3xl font-black tracking-tight mb-2 uppercase">
              Spiegazioni con <span className="text-primary neon-text italic">Analogie</span>
            </h1>
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest">Inserisci un concetto difficile e lo spiegheremo usando ciò che ami.</p>
          </header>

          <div className="space-y-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="glass-card p-6 lg:p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-4">Qual è il concetto?</label>
                  <input 
                    type="text"
                    value={concept}
                    onChange={(e) => setConcept(e.target.value)}
                    placeholder="Es: Funzioni ricorsive, DNA, Meccanica Quantistica..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-primary transition-all placeholder:text-white/20 text-xs lg:text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-4">I tuoi interessi attuali</label>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((int, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary text-[9px] font-black uppercase tracking-widest">
                        {int}
                      </span>
                    ))}
                    <button 
                      onClick={addInterest}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/40 text-[9px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Aggiungi
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end mt-8">
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating || !concept.trim()}
                  className="w-full lg:w-auto flex items-center justify-center gap-2 px-10 py-4 bg-primary text-white font-black rounded-xl neon-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-50 text-[11px] uppercase tracking-widest"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                  Spiegamelo Ora
                </button>
              </div>
            </div>

            {explanation && (
              <div className="glass-card p-6 lg:p-10 animate-slide-up border-primary/20">
                <div className="flex items-center gap-3 mb-6 text-primary">
                  <Lightbulb className="w-5 h-5" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em]">Capire "{concept}"</span>
                </div>
                <div className="text-white/90 leading-relaxed text-sm lg:text-lg italic font-sans">
                  "{explanation}"
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
