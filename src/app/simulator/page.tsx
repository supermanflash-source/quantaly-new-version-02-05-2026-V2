"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Zap, Send, Loader2, User, Bot, Award, RefreshCcw } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { SYSTEM_PROMPTS } from '@/lib/ai-router';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

export default function ExamSimulatorPage() {
  const { stream, generate, isGenerating } = useAI();
  const [step, setStep] = useState<'upload' | 'exam' | 'report'>('upload');
  const [material, setMaterial] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'model', content: string}[]>([]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const startExam = async () => {
    if (!material.trim() || isGenerating) return;
    try {
      const firstQuestion = await generate([
        { role: 'user', content: `Ho studiato questo materiale: ${material}. Inizia l'interrogazione facendomi la prima domanda.` }
      ], SYSTEM_PROMPTS.simulator);
      setStep('exam');
      setMessages([{ role: 'model', content: firstQuestion }]);
    } catch (error: any) {
      toast({ 
        variant: 'destructive', 
        title: 'Motore AI non pronto', 
        description: 'Attiva l\'AI locale o inserisci una chiave Groq nelle Impostazioni.' 
      });
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isGenerating) return;
    const userMsg = input;
    setInput('');
    const newHistory = [...messages, { role: 'user' as const, content: userMsg }];
    setMessages(newHistory);

    try {
      let fullResponse = '';
      await stream(
        newHistory,
        SYSTEM_PROMPTS.simulator,
        (chunk) => {
          fullResponse += chunk;
        },
        () => {
          setMessages([...newHistory, { role: 'model', content: fullResponse }]);
        }
      );
    } catch (err: any) {
      toast({ 
        variant: 'destructive', 
        title: 'Errore Generazione', 
        description: 'Il motore AI ha riscontrato un problema.' 
      });
    }
  };

  const finishExam = async () => {
    setStep('report');
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="lg:pl-64 pt-20 min-h-screen flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 scrollbar-custom" ref={scrollRef}>
          <div className="max-w-4xl mx-auto space-y-8">
            {step === 'upload' && (
              <div className="space-y-8 animate-slide-up">
                <header>
                  <h1 className="text-2xl lg:text-3xl font-black tracking-tight mb-2 uppercase">
                    Simulatore <span className="text-primary neon-text italic">Esame</span>
                  </h1>
                  <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest">Mettiti alla prova con un professore AI che ti interroga sui tuoi appunti.</p>
                </header>

                <div className="glass-card p-6 lg:p-8">
                  <label className="block text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-4">Materiale di Studio</label>
                  <textarea 
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    placeholder="Incolla qui il testo del libro o i tuoi appunti..."
                    className="w-full h-64 bg-white/5 border border-white/10 rounded-2xl p-6 text-white outline-none focus:border-primary transition-all resize-none mb-6 text-xs lg:text-sm"
                  />
                  <div className="flex justify-end">
                    <button 
                      onClick={startExam}
                      disabled={isGenerating || !material.trim()}
                      className="w-full lg:w-auto px-10 py-4 bg-primary text-white font-bold rounded-2xl neon-glow hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 text-xs uppercase"
                    >
                      {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                      Inizia Simulazione
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === 'exam' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-10 sticky top-0 z-10 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Interrogazione in corso</span>
                  </div>
                  <button onClick={finishExam} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold uppercase hover:bg-white/10 transition-all">
                    Termina Sessione
                  </button>
                </div>

                {messages.map((msg, i) => (
                  <div key={i} className={cn("flex gap-3 lg:gap-4 animate-slide-up", msg.role === 'user' ? "flex-row-reverse" : "flex-row")}>
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border", msg.role === 'user' ? "bg-white/5 border-white/10" : "bg-primary border-primary/20 shadow-lg shadow-primary/20")}>
                      {msg.role === 'user' ? <User className="w-5 h-5 text-white/40" /> : <Bot className="w-5 h-5 text-white" />}
                    </div>
                    <div className={cn("p-4 lg:p-5 rounded-2xl max-w-[85%] lg:max-w-[80%] border text-xs lg:text-sm leading-relaxed", msg.role === 'user' ? "bg-white/[0.03] border-white/10 rounded-tr-none" : "bg-primary/[0.05] border-primary/20 rounded-tl-none")}>
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {isGenerating && (
                  <div className="flex gap-4 animate-pulse">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Loader2 className="w-5 h-5 text-primary animate-spin" />
                    </div>
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/10 w-48 h-12" />
                  </div>
                )}
              </div>
            )}

            {step === 'report' && (
              <div className="glass-card p-8 lg:p-12 text-center space-y-8 animate-slide-up">
                <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto border border-accent/30 shadow-[0_0_40px_rgba(0,255,157,0.2)]">
                  <Award className="w-10 h-10 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl lg:text-3xl font-black mb-2 uppercase tracking-tighter">Sessione Conclusa</h2>
                  <p className="text-white/40 text-[10px] font-bold tracking-widest uppercase">Ottimo allenamento per l'esame vero!</p>
                </div>
                <button onClick={() => setStep('upload')} className="w-full lg:w-auto px-10 py-4 bg-primary text-white font-bold rounded-2xl neon-glow flex items-center gap-2 mx-auto hover:scale-105 transition-all text-xs uppercase tracking-tight">
                  <RefreshCcw className="w-4 h-4" /> Nuova Interrogazione
                </button>
              </div>
            )}
          </div>
        </div>

        {step === 'exam' && (
          <div className="p-4 lg:p-8 border-t border-white/5 bg-black/40 backdrop-blur-xl">
            <div className="max-w-3xl mx-auto relative group">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Rispondi al professore..."
                className="w-full bg-white/5 border border-white/10 focus:border-primary rounded-2xl py-4 lg:py-5 pl-6 lg:pl-8 pr-16 text-white outline-none transition-all placeholder:text-white/20 text-xs lg:text-sm"
              />
              <button 
                onClick={handleSend}
                disabled={isGenerating || !input.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-3 lg:p-4 rounded-xl bg-primary text-white neon-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}