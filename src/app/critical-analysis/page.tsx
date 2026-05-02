
"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Loader2, AlertTriangle, Eye, ShieldAlert, Sparkles } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { SYSTEM_PROMPTS } from '@/lib/ai-router';
import { toast } from '@/hooks/use-toast';

export default function CriticalAnalysisPage() {
  const { generate, isGenerating } = useAI();
  const [text, setText] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!text.trim() || isGenerating) return;
    setAnalysis(null);

    try {
      const promptText = `Esegui un'analisi critica e debunking di questo testo. Cerca bias, fallacie logiche o opinioni presentate come fatti. Sii oggettivo e analitico. Testo:\n\n${text}`;
      const result = await generate([
        { role: 'user', content: promptText }
      ], SYSTEM_PROMPTS.criticalAnalysis);
      setAnalysis(result);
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
              Analisi <span className="text-destructive neon-text italic">Critica</span>
            </h1>
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest">Debunking e analisi dei bias. Sviluppa il tuo pensiero critico analizzando le fonti.</p>
          </header>

          <div className="space-y-8 animate-slide-up">
            <div className="glass-card p-6 lg:p-8">
              <label className="block text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-4">Testo da Analizzare</label>
              <textarea 
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Incolla qui un articolo, un post o un testo accademico..."
                className="w-full h-48 lg:h-64 bg-white/5 border border-white/10 rounded-2xl p-6 text-white outline-none focus:border-destructive transition-all resize-none mb-6 text-xs lg:text-sm"
              />
              <div className="flex justify-end">
                <button 
                  onClick={handleAnalyze}
                  disabled={isGenerating || !text.trim()}
                  className="w-full lg:w-auto flex items-center justify-center gap-3 px-10 py-4 bg-destructive text-white font-black rounded-2xl shadow-[0_0_30px_rgba(239,68,68,0.2)] hover:scale-[1.03] transition-all disabled:opacity-50 text-[11px] uppercase tracking-widest"
                >
                  {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldAlert className="w-4 h-4" />}
                  Esegui Debunking
                </button>
              </div>
            </div>

            {analysis && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-slide-up">
                <div className="glass-card p-6 lg:p-10 border-destructive/20">
                  <div className="flex items-center gap-3 mb-8 text-destructive font-black uppercase tracking-widest text-[11px]">
                    <AlertTriangle className="w-5 h-5" />
                    Punti Deboli & Bias
                  </div>
                  <div className="prose prose-invert max-w-none text-white/80 leading-relaxed text-xs lg:text-sm whitespace-pre-wrap font-sans">
                    {analysis}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="glass-card p-6 lg:p-8 border-white/5">
                    <div className="flex items-center gap-3 mb-4 text-white font-black uppercase tracking-widest text-[9px]">
                      <Eye className="w-4 h-4" />
                      Suggerimenti per Approfondire
                    </div>
                    <p className="text-[10px] lg:text-xs text-white/40 leading-relaxed font-sans">
                      L'AI ha evidenziato potenziali lacune logiche. Ti consigliamo di verificare le fonti citate e cercare punti di vista opposti per bilanciare l'analisi.
                    </p>
                  </div>
                  <div className="glass-card p-6 lg:p-8 border-accent/20">
                    <div className="flex items-center gap-3 mb-4 text-accent font-black uppercase tracking-widest text-[9px]">
                      <Sparkles className="w-4 h-4" />
                      Conclusione Neutrale
                    </div>
                    <p className="text-[10px] lg:text-xs text-white/70 leading-relaxed font-bold font-sans">
                      Ricorda: l'AI locale analizza il testo basandosi sulla logica linguistica e fattuale disponibile. Usa questi risultati come punto di partenza per la tua riflessione personale.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
