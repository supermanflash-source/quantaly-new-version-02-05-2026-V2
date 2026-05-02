
"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Languages, ArrowRightLeft, Loader2, Copy } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { SYSTEM_PROMPTS } from '@/lib/ai-router';
import { toast } from '@/hooks/use-toast';

export default function TranslatorPage() {
  const { generate, isGenerating } = useAI();
  const [text, setText] = useState('');
  const [targetLang, setTargetLang] = useState('Inglese');
  const [result, setResult] = useState<{translatedText: string, explanation: string} | null>(null);

  const handleTranslate = async () => {
    if (!text.trim() || isGenerating) return;
    try {
      const promptText = `Traduci il seguente testo in ${targetLang}. Fornisci una traduzione accurata e una breve spiegazione grammaticale o note di vocabolario utili per uno studente. Rispondi con la traduzione seguita dalle note. Testo:\n\n${text}`;
      
      const res = await generate([
        { role: 'user', content: promptText }
      ], SYSTEM_PROMPTS.translator);
      
      // Split result assuming AI provides translation then explanation
      const parts = res.split(/\n\n|Note:|Spiegazione:/i);
      setResult({
        translatedText: parts[0]?.trim() || res,
        explanation: parts.slice(1).join('\n').trim() || "Nessuna nota aggiuntiva disponibile."
      });
    } catch (e) {
      console.error(e);
      toast({ 
        variant: 'destructive', 
        title: 'Errore Traduzione', 
        description: 'Controlla la configurazione AI nelle Impostazioni.' 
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
              Traduttore <span className="text-primary neon-text italic">Accademico</span>
            </h1>
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest">Traduzioni precise con spiegazioni grammaticali incluse.</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/30">Testo Originale</span>
                <select 
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-[10px] font-bold outline-none text-white uppercase tracking-widest"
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
                className="w-full h-48 lg:h-64 bg-transparent border-none outline-none resize-none text-base lg:text-lg placeholder:text-white/10 text-white"
              />
              <div className="flex justify-end pt-4">
                <button 
                  onClick={handleTranslate}
                  disabled={isGenerating || !text.trim()}
                  className="w-full lg:w-auto px-8 py-3 bg-primary text-white font-bold rounded-xl neon-glow flex items-center justify-center gap-2 hover:scale-105 transition-all disabled:opacity-50 text-[11px] uppercase tracking-widest"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRightLeft className="w-5 h-5" />}
                  Traduci
                </button>
              </div>
            </div>

            <div className="glass-card p-6 space-y-6 relative overflow-hidden flex flex-col">
              <div className="absolute top-4 right-4">
                <button 
                  onClick={() => result && navigator.clipboard.writeText(result.translatedText)} 
                  className="p-2 hover:bg-white/10 rounded-lg text-white/20 hover:text-white transition-all"
                  disabled={!result}
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary/50 block mb-4">Risultato in {targetLang}</span>
              {result ? (
                <div className="space-y-6 animate-slide-up flex-1">
                  <p className="text-base lg:text-xl font-medium leading-relaxed text-white/90">{result.translatedText}</p>
                  <div className="pt-6 border-t border-white/5">
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-accent mb-2 block">Note del Traduttore AI</span>
                    <p className="text-xs lg:text-sm text-white/50 leading-relaxed italic font-sans">{result.explanation}</p>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center opacity-10">
                  <Languages className="w-12 h-12 lg:w-16 lg:h-16 mb-4" />
                  <p className="font-bold uppercase tracking-widest text-[10px]">In attesa di input...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
