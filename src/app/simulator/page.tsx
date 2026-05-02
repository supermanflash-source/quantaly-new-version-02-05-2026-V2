"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Zap, Send, Loader2, User, Bot, Award, AlertCircle, RefreshCcw } from 'lucide-react';
import { examSimulator, ExamSimulatorInput, ExamSimulatorOutput } from '@/ai/flows/exam-simulator';
import { cn } from '@/lib/utils';

export default function ExamSimulatorPage() {
  const [step, setStep] = useState<'upload' | 'exam' | 'report'>('upload');
  const [material, setMaterial] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'model', content: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<ExamSimulatorOutput | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const startExam = async () => {
    if (!material.trim()) return;
    setIsLoading(true);
    try {
      const result = await examSimulator({
        studyMaterial: material,
        command: 'start_exam'
      });
      setMessages([{ role: 'model', content: result.aiResponse }]);
      setStep('exam');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input;
    setInput('');
    const newHistory = [...messages, { role: 'user' as const, content: userMsg }];
    setMessages(newHistory);
    setIsLoading(true);

    try {
      const result = await examSimulator({
        studyMaterial: material,
        command: 'evaluate_answer',
        userAnswer: userMsg,
        conversationHistory: newHistory
      });
      setMessages([...newHistory, { role: 'model', content: `${result.explanation}\n\nProssima domanda: ${result.aiResponse}` }]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const finishExam = async () => {
    setIsLoading(true);
    try {
      const result = await examSimulator({
        studyMaterial: material,
        command: 'generate_report',
        conversationHistory: messages
      });
      setReport(result);
      setStep('report');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05040a]">
      <Sidebar />
      <Navbar />
      
      <main className="pl-64 pt-16 min-h-screen flex flex-col">
        <div className="flex-1 overflow-y-auto p-8 scrollbar-custom" ref={scrollRef}>
          <div className="max-w-4xl mx-auto space-y-8">
            {step === 'upload' && (
              <div className="space-y-8 animate-slide-up">
                <header>
                  <h1 className="text-3xl font-black tracking-tight mb-2">
                    Simulatore d'<span className="text-primary neon-text">Interrogazione</span>
                  </h1>
                  <p className="text-white/50">Carica il materiale e mettiti alla prova con un'interrogazione orale simulata.</p>
                </header>
                <div className="glass-card p-8">
                  <label className="block text-sm font-bold text-white/30 uppercase tracking-[0.2em] mb-4">Materiale di Studio</label>
                  <textarea 
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    placeholder="Incolla qui il testo del libro o i tuoi appunti..."
                    className="w-full h-64 bg-white/5 border border-white/10 rounded-2xl p-6 text-white outline-none focus:border-primary transition-all resize-none mb-6"
                  />
                  <div className="flex justify-end">
                    <button 
                      onClick={startExam}
                      disabled={isLoading || !material.trim()}
                      className="px-10 py-4 bg-primary text-white font-bold rounded-2xl neon-glow hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                    >
                      {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
                      Inizia Interrogazione
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === 'exam' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-10 sticky top-0 z-10 bg-[#05040a]/80 backdrop-blur-md p-4 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-accent animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-widest text-white/60">Interrogazione in corso...</span>
                  </div>
                  <button onClick={finishExam} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold uppercase hover:bg-white/10 transition-all">
                    Concludi e Report
                  </button>
                </div>

                {messages.map((msg, i) => (
                  <div key={i} className={cn("flex gap-4 animate-slide-up", msg.role === 'user' ? "flex-row-reverse" : "flex-row")}>
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-lg", msg.role === 'user' ? "bg-white/10" : "bg-primary neon-glow")}>
                      {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                    </div>
                    <div className={cn("p-6 rounded-2xl max-w-[80%] border", msg.role === 'user' ? "bg-white/5 border-white/10 rounded-tr-none" : "bg-primary/5 border-primary/20 rounded-tl-none")}>
                      <p className="whitespace-pre-wrap leading-relaxed text-sm md:text-base">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-4 animate-pulse">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Loader2 className="w-5 h-5 text-primary animate-spin" />
                    </div>
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 w-48 h-16" />
                  </div>
                )}
              </div>
            )}

            {step === 'report' && report && (
              <div className="space-y-8 animate-slide-up">
                <header className="text-center">
                  <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-accent/30 shadow-[0_0_40px_rgba(0,255,255,0.2)]">
                    <Award className="w-10 h-10 text-accent" />
                  </div>
                  <h1 className="text-4xl font-black tracking-tight mb-2">Report <span className="text-accent">Finale</span></h1>
                  <p className="text-white/40 uppercase text-xs font-bold tracking-widest">Ottimo lavoro, ecco come sei andato</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass-card p-8 border-accent/20">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-accent" /> Valutazione per Argomento
                    </h3>
                    <div className="space-y-6">
                      {report.topicScores?.map((item, i) => (
                        <div key={i} className="space-y-2">
                          <div className="flex justify-between text-sm font-bold">
                            <span className="text-white/60">{item.topic}</span>
                            <span className="text-accent">{item.score}/10</span>
                          </div>
                          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-accent transition-all duration-1000" style={{ width: `${item.score * 10}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-card p-8">
                    <h3 className="text-lg font-bold mb-4">Feedback Generale</h3>
                    <div className="prose prose-invert prose-sm">
                      <p className="text-white/70 leading-relaxed italic">"{report.aiResponse}"</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center pt-8">
                  <button onClick={() => setStep('upload')} className="flex items-center gap-3 px-10 py-4 bg-primary text-white font-bold rounded-2xl neon-glow hover:scale-105 transition-all">
                    <RefreshCcw className="w-5 h-5" /> Inizia Nuova Simulazione
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {step === 'exam' && (
          <div className="p-8 border-t border-white/5 bg-[#05040a]/80 backdrop-blur-xl">
            <div className="max-w-3xl mx-auto relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Rispondi alla domanda..."
                className="w-full bg-white/5 border border-white/10 focus:border-primary rounded-2xl py-5 pl-8 pr-16 text-white outline-none transition-all placeholder:text-white/20 shadow-2xl"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-xl bg-primary text-white neon-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}