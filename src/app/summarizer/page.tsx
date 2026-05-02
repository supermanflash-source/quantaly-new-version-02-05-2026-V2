
"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { FileText, Loader2, BookOpen } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { SYSTEM_PROMPTS } from '@/lib/ai-router';
import { AIModelSetup } from '@/components/AIModelSetup';

export default function SummarizerPage() {
  const { generate, isGenerating, localModelStatus } = useAI();
  const [text, setText] = useState('');
  const [detailLevel, setDetailLevel] = useState<'brief' | 'medium' | 'complete'>('medium');
  const [summary, setSummary] = useState<string | null>(null);

  const handleSummarize = async () => {
    if (!text.trim() || isGenerating) return;
    setSummary(null);

    try {
      const prompt = `Riassumi questo testo in modo ${detailLevel === 'brief' ? 'molto sintetico' : detailLevel === 'medium' ? 'equilibrato' : 'dettagliato'}:\n\n${text}`;
      const result = await generate([{ role: 'user', content: prompt }], SYSTEM_PROMPTS.summarizer);
      setSummary(result);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-4xl mx-auto space-y-10">
          <header className="animate-slide-up">
            <h1 className="text-3xl font-black tracking-tight mb-2">
              Riassunto <span className="text-primary neon-text">Intelligente</span>
            </h1>
            <p className="text-white/50 text-sm">Trasforma capitoli lunghi in sintesi perfette per studiare.</p>
          </header>

          <div className="space-y-6 animate-slide-up">
            {localModelStatus === 'idle' && <AIModelSetup />}

            <div className="glass-card p-6">
              <label className="block text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-4">Testo da riassumere</label>
              <textarea 
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Incolla qui i tuoi appunti o il testo del libro..."
                className="w-full h-48 bg-white/5 border border-white/10 rounded-2xl p-6 text-white outline-none focus:border-primary transition-all resize-none mb-6 text-sm"
              />
              
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-2">
                  {(['brief', 'medium', 'complete'] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => setDetailLevel(level)}
                      className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase transition-all ${
                        detailLevel === level 
                          ? "bg-primary text-white neon-glow" 
                          : "bg-white/5 text-white/40 hover:bg-white/10"
                      }`}
                    >
                      {level === 'brief' ? 'Breve' : level === 'medium' ? 'Medio' : 'Completo'}
                    </button>
                  ))}
                </div>

                <button 
                  onClick={handleSummarize}
                  disabled={isGenerating || !text.trim() || localModelStatus === 'idle'}
                  className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-xl neon-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-50 text-xs"
                >
                  {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
                  Genera Riassunto
                </button>
              </div>
            </div>

            {summary && (
              <div className="glass-card p-8 animate-slide-up border-primary/20">
                <div className="flex items-center gap-2 mb-6 text-primary">
                  <BookOpen className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Sintesi Generata</span>
                </div>
                <div className="prose prose-invert max-w-none text-white/90 leading-relaxed text-sm whitespace-pre-wrap">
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
