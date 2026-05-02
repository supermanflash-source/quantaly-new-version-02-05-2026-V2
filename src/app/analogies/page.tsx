"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Lightbulb, Send, Loader2, Sparkles } from 'lucide-react';
import { personalizedAnalogies } from '@/ai/flows/personalized-analogies-flow';

export default function AnalogiesPage() {
  const [concept, setConcept] = useState('');
  const [interests, setInterests] = useState(['coding', 'basket', 'gaming']);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!concept.trim()) return;
    setIsGenerating(true);
    setExplanation(null);

    try {
      const result = await personalizedAnalogies({
        concept,
        interests
      });
      setExplanation(result.explanation);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Sidebar />
      <Navbar />
      
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-4xl mx-auto space-y-10">
          <header className="animate-slide-up">
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">
              Spiegazioni con <span className="text-primary neon-text">Analogie</span>
            </h1>
            <p className="text-white/60">Inserisci un concetto difficile e lo spiegheremo usando ciò che ami.</p>
          </header>

          <div className="space-y-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="glass-card p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-white/40 uppercase tracking-wider mb-2">Qual è il concetto?</label>
                  <input 
                    type="text"
                    value={concept}
                    onChange={(e) => setConcept(e.target.value)}
                    placeholder="Es: Funzioni ricorsive, DNA, Meccanica Quantistica..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-primary transition-all placeholder:text-white/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white/40 uppercase tracking-wider mb-2">I tuoi interessi attuali</label>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((int, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
                        {int}
                      </span>
                    ))}
                    <button className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/40 text-xs font-bold uppercase hover:bg-white/10 transition-all">
                      + Aggiungi
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end mt-6">
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating || !concept.trim()}
                  className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl neon-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                  Spiegamelo
                </button>
              </div>
            </div>

            {explanation && (
              <div className="glass-card p-8 animate-slide-up border-primary/20">
                <div className="flex items-center gap-2 mb-6 text-primary">
                  <Lightbulb className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-widest">Capire "{concept}"</span>
                </div>
                <div className="text-white/90 leading-relaxed text-lg italic">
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