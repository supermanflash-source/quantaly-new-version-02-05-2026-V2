"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Calculator, Send, Loader2, Info } from 'lucide-react';
import { mathPhysicsSolver } from '@/ai/flows/math-physics-solver';

export default function MathSolverPage() {
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState<any>(null);
  const [isSolving, setIsSolving] = useState(false);

  const handleSolve = async () => {
    if (!problem.trim()) return;
    setIsSolving(true);
    setSolution(null);

    try {
      const result = await mathPhysicsSolver({
        problemText: problem
      });
      setSolution(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSolving(false);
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
              Problem Solver <span className="text-primary neon-text">Math & Fisica</span>
            </h1>
            <p className="text-white/60">Scrivi il testo del problema e ricevi la soluzione passagio dopo passaggio.</p>
          </header>

          <div className="space-y-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="glass-card p-6">
              <label className="block text-sm font-semibold text-white/40 uppercase tracking-wider mb-4">Descrizione del problema</label>
              <textarea 
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="Esempio: Un'auto accelera da ferma a 100km/h in 5 secondi. Qual è la sua accelerazione media?"
                className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-primary transition-all resize-none mb-6 placeholder:text-white/20"
              />
              
              <div className="flex justify-end">
                <button 
                  onClick={handleSolve}
                  disabled={isSolving || !problem.trim()}
                  className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl neon-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                >
                  {isSolving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Calculator className="w-5 h-5" />}
                  Risolvi Ora
                </button>
              </div>
            </div>

            {solution && (
              <div className="space-y-4 animate-slide-up">
                <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
                  <Info className="w-5 h-5 text-primary" />
                  Soluzione Passo-Passo
                </h3>
                {solution.solutionSteps.map((step: any, idx: number) => (
                  <div key={idx} className="glass-card p-6 border-l-4 border-l-primary/50">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">{step.stepNumber}</span>
                      <p className="font-semibold text-white/90">{step.description}</p>
                    </div>
                    <div className="bg-black/40 p-4 rounded-xl font-mono text-primary text-center text-lg overflow-x-auto">
                      {step.formula}
                    </div>
                  </div>
                ))}
                {solution.finalAnswer && (
                  <div className="glass-card p-6 bg-accent/10 border-accent/20">
                    <span className="text-xs font-bold uppercase text-accent tracking-widest mb-1 block">Risultato Finale</span>
                    <p className="text-2xl font-black text-white">{solution.finalAnswer}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}