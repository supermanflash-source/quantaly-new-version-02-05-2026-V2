"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Brain, Loader2, CheckCircle2, XCircle, RefreshCcw, Trophy } from 'lucide-react';
import { generateQuiz, QuizGeneratorOutput } from '@/ai/flows/quiz-generator-flow';
import { cn } from '@/lib/utils';

export default function QuizPage() {
  const [material, setMaterial] = useState('');
  const [quiz, setQuiz] = useState<QuizGeneratorOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleStart = async () => {
    if (!material.trim()) return;
    setIsLoading(true);
    try {
      const res = await generateQuiz({ material, numQuestions: 5 });
      setQuiz(res);
      setCurrentQ(0);
      setScore(0);
      setShowResult(false);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswer = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === quiz?.questions[currentQ].correctIndex) {
      setScore(prev => prev + 1);
    }
    setTimeout(() => {
      if (currentQ + 1 < (quiz?.questions.length || 0)) {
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
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-4xl mx-auto space-y-10">
          <header className="animate-slide-up">
            <h1 className="text-3xl font-black tracking-tight mb-2">Quiz <span className="text-accent neon-text">Interattivi</span></h1>
            <p className="text-white/50">Genera test a risposta multipla dai tuoi appunti per testare la tua preparazione.</p>
          </header>

          {!quiz && (
            <div className="glass-card p-8 animate-slide-up">
              <label className="block text-xs font-bold text-white/30 uppercase tracking-[0.2em] mb-4">Materiale di Studio</label>
              <textarea 
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                placeholder="Incolla qui il testo per generare le domande..."
                className="w-full h-48 bg-white/5 border border-white/10 rounded-2xl p-6 outline-none focus:border-accent transition-all mb-6"
              />
              <div className="flex justify-end">
                <button 
                  onClick={handleStart}
                  disabled={isLoading || !material.trim()}
                  className="px-10 py-4 bg-accent text-black font-bold rounded-2xl shadow-[0_0_30px_rgba(0,255,157,0.3)] hover:scale-105 transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Brain className="w-5 h-5" />}
                  Genera Quiz
                </button>
              </div>
            </div>
          )}

          {quiz && !showResult && (
            <div className="space-y-8 animate-slide-up">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white/40 uppercase tracking-widest">Domanda {currentQ + 1} di {quiz.questions.length}</span>
                <div className="h-1 flex-1 mx-8 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-accent transition-all duration-500" style={{ width: `${((currentQ + 1) / quiz.questions.length) * 100}%` }} />
                </div>
              </div>

              <div className="glass-card p-10">
                <h2 className="text-2xl font-bold mb-10 leading-relaxed">{quiz.questions[currentQ].question}</h2>
                <div className="grid grid-cols-1 gap-4">
                  {quiz.questions[currentQ].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswer(i)}
                      disabled={selectedOption !== null}
                      className={cn(
                        "p-6 rounded-2xl border text-left font-semibold transition-all flex justify-between items-center group",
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
                    <p className="text-sm leading-relaxed"><span className="font-bold text-accent uppercase text-[10px] tracking-widest block mb-2">Perché questa risposta?</span> {quiz.questions[currentQ].explanation}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {showResult && (
            <div className="glass-card p-12 text-center space-y-8 animate-slide-up">
              <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto border border-accent/30 shadow-[0_0_50px_rgba(0,255,157,0.2)]">
                <Trophy className="w-12 h-12 text-accent" />
              </div>
              <div>
                <h2 className="text-4xl font-black mb-2">Ottimo Lavoro!</h2>
                <p className="text-white/40 uppercase text-xs font-bold tracking-widest">Hai completato il quiz "{quiz?.quizTitle}"</p>
              </div>
              <div className="text-7xl font-black text-accent">{score}<span className="text-2xl text-white/20">/{quiz?.questions.length}</span></div>
              <button onClick={() => setQuiz(null)} className="px-10 py-4 bg-primary text-white font-bold rounded-2xl neon-glow flex items-center gap-2 mx-auto hover:scale-105 transition-all">
                <RefreshCcw className="w-5 h-5" /> Nuovo Quiz
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}