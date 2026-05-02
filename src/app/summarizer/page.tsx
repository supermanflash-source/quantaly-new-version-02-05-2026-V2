"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { FileText, Loader2, BookOpen, Copy, Sparkles } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { SYSTEM_PROMPTS } from '@/lib/ai-router';
import { AIModelSetup } from '@/components/AIModelSetup';
import { toast } from '@/hooks/use-toast';

export default function SummarizerPage() {
  const { generate, isGenerating, localModelStatus, isGroqActive } = useAI();
  const [text, setText] = useState('');
  const [detailLevel, setDetailLevel] = useState<'brief' | 'medium' | 'complete'>('medium');
  const [summary, setSummary] = useState<string | null>(null);

  const handleSummarize = async () => {
    if (!text.trim() || isGenerating) return;
    setSummary(null);

    try {
      const promptText = `Riassumi questo testo in modo ${detailLevel === 'brief' ? 'molto sintetico' : detailLevel === 'medium' ? 'equilibrato' : 'dettagliato'}. Mantieni un tono energetico e utile per lo studio. Testo:\n\n${text}`;
      const result = await generate([{ role: 'user', content: promptText }], SYSTEM_PROMPTS.summarizer);
      setSummary(result);
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Errore Generazione', description: error.message });
    }
  };

  const copySummary = () => {
    if (summary) {
      navigator.clipboard.writeText(summary);
      toast({ title: 'Copiato!', description: 'Il riassunto è negli appunti.' });
    }
  };

  const showSetup = localModelStatus === 'idle' && !isGroqActive;

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-4xl mx-auto space-y-10">
          <header className="animate-slide-up">
            <h1 className="text-3xl font-black tracking-tight mb-2 uppercase">
              Riassunto <span className="text-primary neon-text italic">Intelligente</span>
            </h1>
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest">Trasforma capitoli lunghi in sintesi perfette per studiare in metà tempo.</p>
          </header>

          <div className="space-y-6 animate-slide-up">
            {showSetup && <AIModelSetup />}

            <div className="glass-card p-6">
              <label className="block text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-4">Incolla qui il testo del libro</label>
              <textarea 
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Es: Il periodo del Rinascimento ha portato grandi innovazioni nell'arte e nella scienza..."
                className="w-full h-48 bg-white/5 border border-white/10 rounded-2xl p-6 text-white outline-none focus:border-primary transition-all resize-none mb-6 text-sm"
              />
              
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
                  {(['brief', 'medium', 'complete'] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => setDetailLevel(level)}
                      className={`px-4 py-2 rounded-lg text-[9px] font-bold uppercase transition-all ${
                        detailLevel === level 
                          ? "bg-primary text-white shadow-lg" 
                          : "text-white/30 hover:text-white"
                      }`}
                    >
                      {level === 'brief' ? 'Fast' : level === 'medium' ? 'Equilibrato' : 'Full'}
                    </button>
                  ))}
                </div>

                <button 
                  onClick={handleSummarize}
                  disabled={isGenerating || !text.trim() || (localModelStatus === 'idle' && !isGroqActive)}
                  className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl neon-glow hover:scale-[1.03] active:scale-[0.97] transition-all disabled:opacity-50 text-[10px] uppercase tracking-tight"
                >
                  {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  Genera Sintesi
                </button>
              </div>
            </div>

            {summary && (
              <div className="glass-card p-8 animate-slide-up border-primary/20 relative overflow-hidden group">
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={copySummary} className="p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-white">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center gap-2 mb-6 text-primary">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    {isGroqActive ? 'Sintesi Cloud Pro' : 'Sintesi elaborata in locale'}
                  </span>
                </div>
                <div className="prose prose-invert max-w-none text-white/90 leading-relaxed text-sm whitespace-pre-wrap font-sans">
                  {summary}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
