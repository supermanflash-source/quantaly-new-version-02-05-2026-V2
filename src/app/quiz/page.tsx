
"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Brain, Loader2, CheckCircle2, XCircle, RefreshCcw, Trophy } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { SYSTEM_PROMPTS } from '@/lib/ai-router';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

interface Question {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface QuizData {
  quizTitle: string;
  questions: Question[];
}

export default function QuizPage() {
  const { generate, isGenerating } = useAI();
  const [material, setMaterial] = useState('');
  const [quiz, setQuiz] = useState<QuizData | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleStart = async () => {
    if (!material.trim() || isGenerating) return;
    
    try {
      const promptText = `Genera un quiz di 5 domande a risposta multipla basato su questo testo. Rispondi SOLO con un oggetto JSON valido con questa struttura: { "quizTitle": "Titolo", "questions": [ { "question": "...", "options": ["A", "B", "C", "D"], "correctIndex": 0, "explanation": "..." } ] }. Testo:\n\n${material}`;
      
      const res = await generate([{ role: 'user', content: promptText }], SYSTEM_PROMPTS.quiz);
      
      // Estrai il JSON dalla risposta (gestisce eventuali testi extra dell'AI)
      const jsonMatch = res.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Risposta AI non valida");
      
      const parsedQuiz = JSON.parse(jsonMatch[0]);
      setQuiz(parsedQuiz);
      setCurrentQ(0);
      setScore(0);
      setShowResult(false);
      setSelectedOption(null);
    } catch (e) {
      console.error(e);
      toast({ 
        variant: 'destructive', 
        title: 'Errore Generazione', 
        description: 'Impossibile creare il quiz. Riprova con un testo più breve o controlla le impostazioni.' 
      });
    }
  };

  const handleAnswer = (idx: number) => {
    if (selectedOption !== null || !quiz) return;
    setSelectedOption(idx);
    
    if (idx === quiz.questions[currentQ].correctIndex) {
      setScore(prev => prev + 1);
    }
    
    setTimeout(() => {
      if (currentQ + 1 < quiz.questions.length) {
        setCurrentQ(prev => prev + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="lg:pl-64 pt-20 min-h-screen">
        <div className="p-4 lg:p-8 max-w-4xl mx-auto space-y-10">
          <header className="animate-slide-up">
            <h1 className="text-2xl lg:text-3xl font-black tracking-tight mb-2 uppercase">
              Quiz <span className="text-accent neon-text">Interattivi</span>
            </h1>
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest">Genera test a risposta multipla dai tuoi appunti per testare la tua preparazione.</p>
          </header>

          {!quiz && (
            <div className="glass-card p-6 lg:p-10 animate-slide-up">
              <label className="block text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-4">Materiale di Studio</label>
              <textarea 
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                placeholder="Incolla qui il testo per generare le domande..."
                className="w-full h-48 lg:h-64 bg-white/5 border border-white/10 rounded-2xl p-6 text-white outline-none focus:border-accent transition-all mb-6 text-xs lg:text-sm"
              />
              <div className="flex justify-end">
                <button 
                  onClick={handleStart}
                  disabled={isGenerating || !material.trim()}
                  className="w-full lg:w-auto px-10 py-4 bg-accent text-accent-foreground font-black rounded-2xl hover:scale-[1.02] transition-all disabled:opacity-50 flex items-center justify-center gap-3 text-xs uppercase"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Brain className="w-5 h-5" />}
                  Genera Quiz
                </button>
              </div>
            </div>
          )}

          {quiz && !showResult && (
            <div className="space-y-8 animate-slide-up">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Domanda {currentQ + 1} di {quiz.questions.length}</span>
                <div className="h-1.5 flex-1 mx-8 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-accent transition-all duration-500" style={{ width: `${((currentQ + 1) / quiz.questions.length) * 100}%` }} />
                </div>
              </div>

              <div className="glass-card p-6 lg:p-10 border-accent/20">
                <h2 className="text-lg lg:text-2xl font-bold mb-10 leading-relaxed">{quiz.questions[currentQ].question}</h2>
                <div className="grid grid-cols-1 gap-4">
                  {quiz.questions[currentQ].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswer(i)}
                      disabled={selectedOption !== null}
                      className={cn(
                        "p-5 lg:p-6 rounded-2xl border text-left font-bold transition-all flex justify-between items-center group text-xs lg:text-sm",
                        selectedOption === null ? "bg-white/5 border-white/10 hover:bg-white/10 hover:border-accent/50" :
                        i === quiz.questions[currentQ].correctIndex ? "bg-accent/20 border-accent text-accent" :
                        selectedOption === i ? "bg-destructive/20 border-destructive text-destructive" : "bg-white/5 border-white/5 opacity-50"
                      )}
                    >
                      {opt}
                      {selectedOption !== null && i === quiz.questions[currentQ].correctIndex && <CheckCircle2 className="w-5 h-5" />}
                      {selectedOption === i && i !== quiz.questions[currentQ].correctIndex && <XCircle className="w-5 h-5" />}
                    </button>
                  ))}
                </div>
                {selectedOption !== null && (
                  <div className="mt-8 p-6 bg-accent/5 border border-accent/20 rounded-2xl animate-slide-up">
                    <p className="text-[11px] lg:text-xs leading-relaxed font-medium">
                      <span className="font-black text-accent uppercase text-[9px] tracking-widest block mb-2">Spiegazione</span> 
                      {quiz.questions[currentQ].explanation}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {showResult && (
            <div className="glass-card p-10 lg:p-16 text-center space-y-8 animate-slide-up border-accent/30 bg-accent/[0.02]">
              <div className="w-20 h-20 lg:w-24 lg:h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto border border-accent/30 shadow-[0_0_50px_rgba(0,255,157,0.2)]">
                <Trophy className="w-10 h-10 lg:w-12 lg:h-12 text-accent" />
              </div>
              <div>
                <h2 className="text-3xl lg:text-5xl font-black mb-2 uppercase tracking-tighter">Ottimo Lavoro!</h2>
                <p className="text-white/40 uppercase text-[10px] font-bold tracking-widest">Sessione completata con successo</p>
              </div>
              <div className="text-6xl lg:text-8xl font-black text-accent">{score}<span className="text-2xl text-white/20">/{quiz?.questions.length}</span></div>
              <button onClick={() => setQuiz(null)} className="px-10 py-5 bg-primary text-white font-black rounded-2xl neon-glow flex items-center gap-3 mx-auto hover:scale-105 transition-all text-xs uppercase">
                <RefreshCcw className="w-5 h-5" /> Nuovo Quiz
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
