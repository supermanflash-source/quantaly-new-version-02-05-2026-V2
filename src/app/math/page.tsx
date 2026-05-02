"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Calculator, Loader2, Info } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { SYSTEM_PROMPTS } from '@/lib/ai-router';
import { toast } from '@/hooks/use-toast';

export default function MathSolverPage() {
  const { generate, isGenerating } = useAI();
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState<string | null>(null);

  const handleSolve = async () => {
    if (!problem.trim() || isGenerating) return;
    setSolution(null);

    try {
      const result = await generate([
        { role: 'user', content: `Risolvi questo problema passo dopo passo, spiegando bene ogni passaggio e usando KaTeX per le formule: ${problem}` }
      ], SYSTEM_PROMPTS.math);
      setSolution(result);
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
        <div className="p-4 lg:p-8 max-w-4xl mx-auto space-y-10">
          <header className="animate-slide-up">
            <h1 className="text-2xl lg:text-3xl font-black tracking-tight mb-2 uppercase">
              Math <span className="text-primary neon-text italic">Assistant</span>
            </h1>
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest">Inserisci un problema di matematica o fisica e ricevi la soluzione guidata.</p>
          </header>

          <div className="space-y-6 animate-slide-up">
            <div className="glass-card p-6">
              <label className="block text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-4">Testo del problema</label>
              <textarea 
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="Esempio: Calcola l'ipotenusa di un triangolo rettangolo con cateti di 3cm e 4cm..."
                className="w-full h-32 lg:h-48 bg-white/5 border border-white/10 rounded-2xl p-6 text-white outline-none focus:border-primary transition-all resize-none mb-6 text-xs lg:text-sm"
              />
              
              <div className="flex justify-end">
                <button 
                  onClick={handleSolve}
                  disabled={isGenerating || !problem.trim()}
                  className="w-full lg:w-auto flex items-center justify-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl neon-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-50 text-xs uppercase"
                >
                  {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Calculator className="w-4 h-4" />}
                  Risolvi Ora
                </button>
              </div>
            </div>

            {solution && (
              <div className="glass-card p-6 lg:p-8 animate-slide-up border-primary/20">
                <div className="flex items-center gap-2 mb-6 text-primary">
                  <Info className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Spiegazione Dettagliata</span>
                </div>
                <div className="text-white/90 leading-relaxed text-xs lg:text-sm whitespace-pre-wrap font-sans">
                  {solution}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}