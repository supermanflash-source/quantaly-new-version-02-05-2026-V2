"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Languages, ArrowRightLeft, Loader2, Copy } from 'lucide-react';
import { translateText } from '@/ai/flows/translator-flow';
import { toast } from '@/hooks/use-toast';

export default function TranslatorPage() {
  const [text, setText] = useState('');
  const [targetLang, setTargetLang] = useState('Inglese');
  const [result, setResult] = useState<{translatedText: string, explanation: string} | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleTranslate = async () => {
    if (!text.trim()) return;
    setIsLoading(true);
    try {
      const res = await translateText({ text, targetLanguage: targetLang });
      setResult(res);
    } catch (e) {
      console.error(e);
      toast({ variant: 'destructive', title: 'Errore nella traduzione' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-5xl mx-auto space-y-10">
          <header className="animate-slide-up">
            <h1 className="text-3xl font-black tracking-tight mb-2">Traduttore <span className="text-primary neon-text">Accademico</span></h1>
            <p className="text-white/50">Traduzioni precise con spiegazioni grammaticali incluse.</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-white/30">Testo Originale</span>
                <select 
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-xs font-bold outline-none"
                >
                  <option value="Inglese">Inglese</option>
                  <option value="Italiano">Italiano</option>
                  <option value="Spagnolo">Spagnolo</option>
                  <option value="Francese">Francese</option>
                  <option value="Tedesco">Tedesco</option>
                </select>
              </div>
              <textarea 
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Inserisci il testo da tradurre..."
                className="w-full h-64 bg-transparent border-none outline-none resize-none text-lg placeholder:text-white/10"
              />
              <div className="flex justify-end pt-4">
                <button 
                  onClick={handleTranslate}
                  disabled={isLoading || !text.trim()}
                  className="px-8 py-3 bg-primary text-white font-bold rounded-xl neon-glow flex items-center gap-2 hover:scale-105 transition-all disabled:opacity-50"
                >
                  {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRightLeft className="w-5 h-5" />}
                  Traduci
                </button>
              </div>
            </div>

            <div className="glass-card p-6 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <button onClick={() => result && navigator.clipboard.writeText(result.translatedText)} className="text-white/20 hover:text-white transition-colors">
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary/50 block mb-4">Risultato in {targetLang}</span>
              {result ? (
                <div className="space-y-6 animate-slide-up">
                  <p className="text-xl font-medium leading-relaxed">{result.translatedText}</p>
                  <div className="pt-6 border-t border-white/5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-2 block">Note del Traduttore AI</span>
                    <p className="text-sm text-white/50 leading-relaxed italic">{result.explanation}</p>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center opacity-10">
                  <Languages className="w-16 h-16 mb-4" />
                  <p className="font-bold uppercase tracking-widest text-xs">In attesa di input...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}