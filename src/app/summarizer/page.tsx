"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { FileUp, FileText, Send, Loader2, BookOpen } from 'lucide-react';
import { smartSummarizer, SmartSummarizerInput } from '@/ai/flows/smart-summarizer-flow';

export default function SummarizerPage() {
  const [text, setText] = useState('');
  const [detailLevel, setDetailLevel] = useState<'brief' | 'medium' | 'complete'>('medium');
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  const handleSummarize = async () => {
    if (!text.trim()) return;
    setIsSummarizing(true);
    setSummary(null);

    try {
      const result = await smartSummarizer({
        textInput: text,
        detailLevel: detailLevel
      });
      setSummary(result.summary);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSummarizing(false);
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
              Riassuntore <span className="text-primary neon-text">Intelligente</span>
            </h1>
            <p className="text-white/60">Incolla il testo o carica un documento per generare un riassunto strutturato.</p>
          </header>

          <div className="space-y-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="glass-card p-6">
              <label className="block text-sm font-semibold text-white/40 uppercase tracking-wider mb-4">Contenuto da riassumere</label>
              <textarea 
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Incolla qui i tuoi appunti o il testo del libro..."
                className="w-full h-48 bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-primary transition-all resize-none mb-6 placeholder:text-white/20"
              />
              
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-2">
                  {(['brief', 'medium', 'complete'] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => setDetailLevel(level)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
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
                  disabled={isSummarizing || !text.trim()}
                  className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-xl neon-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                >
                  {isSummarizing ? <Loader2 className="w-5 h-5 animate-spin" /> : <FileText className="w-5 h-5" />}
                  Genera Riassunto
                </button>
              </div>
            </div>

            {summary && (
              <div className="glass-card p-8 animate-slide-up border-primary/20">
                <div className="flex items-center gap-2 mb-6 text-primary">
                  <BookOpen className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-widest">Il Tuo Riassunto</span>
                </div>
                <div className="prose prose-invert max-w-none text-white/90 leading-relaxed space-y-4">
                  {summary.split('\n').map((line, i) => {
                    if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold text-primary mt-6">{line.replace('# ', '')}</h1>;
                    if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold text-white mt-4">{line.replace('## ', '')}</h2>;
                    if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-bold text-white/80 mt-3">{line.replace('### ', '')}</h3>;
                    return <p key={i}>{line}</p>;
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}