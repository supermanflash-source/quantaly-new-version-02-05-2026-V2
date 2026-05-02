"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { BrainCircuit, Loader2, ArrowRight, RotateCcw, Check, X } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { SYSTEM_PROMPTS } from '@/lib/ai-router';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

interface Card {
  question: string;
  answer: string;
}

export default function FlashcardsPage() {
  const { generate, isGenerating } = useAI();
  const [notes, setNotes] = useState('');
  const [cards, setCards] = useState<Card[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleGenerate = async () => {
    if (!notes.trim() || isGenerating) return;
    try {
      const result = await generate([
        { role: 'user', content: `Genera flashcards dal seguente testo. Formato: Domanda: [Testo] | Risposta: [Testo].\n\nTesto: ${notes}` }
      ], SYSTEM_PROMPTS.flashcards);
      
      const parsedCards = result.split('\n')
        .filter(line => line.includes('|'))
        .map(line => {
          const [q, a] = line.split('|');
          return {
            question: q.replace('Domanda:', '').trim(),
            answer: a.replace('Risposta:', '').trim()
          };
        })
        .filter(c => c.question && c.answer);

      if (parsedCards.length === 0) throw new Error("Formato risposta non valido");

      setCards(parsedCards);
      setCurrentIndex(0);
      setIsFlipped(false);
    } catch (error: any) {
      toast({ 
        variant: 'destructive', 
        title: 'Motore AI non pronto', 
        description: 'Attiva l\'AI locale o inserisci una chiave Groq nelle Impostazioni.' 
      });
    }
  };

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 150);
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="lg:pl-64 pt-20 min-h-screen">
        <div className="p-4 lg:p-8 max-w-4xl mx-auto space-y-10">
          <header className="animate-slide-up">
            <h1 className="text-2xl lg:text-3xl font-black tracking-tight mb-2 uppercase">
              Flashcard <span className="text-primary neon-text italic">Gen</span>
            </h1>
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest">Trasforma istantaneamente i tuoi appunti in un set di studio interattivo.</p>
          </header>

          {cards.length === 0 ? (
            <div className="glass-card p-6 lg:p-8 animate-slide-up">
              <label className="block text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-4">Incolla qui i tuoi appunti</label>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Es: Il sistema solare è composto da 8 pianeti. Il primo è Mercurio..."
                className="w-full h-48 bg-white/5 border border-white/10 rounded-2xl p-6 text-white outline-none focus:border-primary transition-all resize-none mb-6 text-xs lg:text-sm"
              />
              <div className="flex justify-end">
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating || !notes.trim()}
                  className="w-full lg:w-auto px-10 py-4 bg-primary text-white font-bold rounded-2xl neon-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-3 text-xs uppercase"
                >
                  {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <BrainCircuit className="w-4 h-4" />}
                  Genera Set Studio
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-10 animate-slide-up">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em]">Card {currentIndex + 1} di {cards.length}</span>
                <button onClick={() => setCards([])} className="text-[10px] font-bold text-primary hover:underline flex items-center gap-2 uppercase tracking-widest">
                  <RotateCcw className="w-3 h-3" /> Ricomincia
                </button>
              </div>

              <div 
                className="relative h-64 lg:h-80 w-full perspective-1000 cursor-pointer group"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <div className={cn(
                  "relative w-full h-full transition-all duration-500 preserve-3d shadow-2xl",
                  isFlipped ? "rotate-y-180" : ""
                )}>
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden glass-card flex flex-col items-center justify-center p-6 lg:p-10 text-center border-primary/20">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-[0.4em] mb-4">Domanda</span>
                    <h2 className="text-base lg:text-xl font-bold leading-relaxed">{cards[currentIndex].question}</h2>
                  </div>
                  
                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden glass-card flex flex-col items-center justify-center p-6 lg:p-10 text-center border-emerald-500/20 rotate-y-180 bg-emerald-500/[0.02]">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-[0.4em] mb-4">Risposta</span>
                    <p className="text-sm lg:text-lg text-white/90 leading-relaxed">{cards[currentIndex].answer}</p>
                    <div className="mt-8 flex gap-4">
                      <button className="p-3 rounded-xl bg-destructive/20 text-destructive hover:bg-destructive transition-colors" onClick={(e) => { e.stopPropagation(); nextCard(); }}>
                        <X className="w-5 h-5" />
                      </button>
                      <button className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 transition-colors" onClick={(e) => { e.stopPropagation(); nextCard(); }}>
                        <Check className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <button 
                  onClick={nextCard}
                  className="w-full lg:w-auto flex items-center justify-center gap-3 px-8 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-[10px] font-bold uppercase tracking-widest"
                >
                  Prossima Card <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <style jsx global>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
}