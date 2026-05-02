"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { BrainCircuit, Loader2, Plus, ArrowRight, RotateCcw, Check, X } from 'lucide-react';
import { generateFlashcards } from '@/ai/flows/flashcard-generator';
import { cn } from '@/lib/utils';

export default function FlashcardsPage() {
  const [notes, setNotes] = useState('');
  const [cards, setCards] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!notes.trim()) return;
    setIsGenerating(true);
    try {
      const result = await generateFlashcards({ notesContent: notes });
      setCards(result.flashcards);
      setCurrentIndex(0);
      setIsFlipped(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 150);
  };

  return (
    <div className="min-h-screen bg-[#05040a]">
      <Sidebar />
      <Navbar />
      
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-4xl mx-auto space-y-10">
          <header className="animate-slide-up">
            <h1 className="text-3xl font-black tracking-tight mb-2">
              Flashcard <span className="text-primary neon-text">Spaced Repetition</span>
            </h1>
            <p className="text-white/50">Trasforma i tuoi appunti in un set di studio interattivo.</p>
          </header>

          {cards.length === 0 ? (
            <div className="glass-card p-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
              <label className="block text-sm font-bold text-white/30 uppercase tracking-[0.2em] mb-4">Incolla i tuoi appunti qui</label>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Es: Il sistema solare è composto da 8 pianeti. Il primo è Mercurio..."
                className="w-full h-48 bg-white/5 border border-white/10 rounded-2xl p-6 text-white outline-none focus:border-primary transition-all resize-none mb-6"
              />
              <div className="flex justify-end">
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating || !notes.trim()}
                  className="px-10 py-4 bg-primary text-white font-bold rounded-2xl neon-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-3"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <BrainCircuit className="w-5 h-5" />}
                  Genera Set di Studio
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-10 animate-slide-up">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white/30 uppercase tracking-[0.3em]">Card {currentIndex + 1} di {cards.length}</span>
                <button onClick={() => setCards([])} className="text-xs font-bold text-primary hover:underline flex items-center gap-2">
                  <RotateCcw className="w-3 h-3" /> Ricomincia
                </button>
              </div>

              <div 
                className="relative h-80 w-full perspective-1000 cursor-pointer group"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <div className={cn(
                  "relative w-full h-full transition-all duration-500 preserve-3d shadow-2xl",
                  isFlipped ? "rotate-y-180" : ""
                )}>
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden glass-card flex flex-col items-center justify-center p-10 text-center border-primary/20">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-[0.4em] mb-4">Domanda</span>
                    <h2 className="text-2xl font-bold leading-relaxed">{cards[currentIndex].question}</h2>
                    <div className="mt-10 text-white/20 text-xs font-bold uppercase">Clicca per scoprire la risposta</div>
                  </div>
                  
                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden glass-card flex flex-col items-center justify-center p-10 text-center border-accent/20 rotate-y-180">
                    <span className="text-[10px] font-bold text-accent uppercase tracking-[0.4em] mb-4">Risposta</span>
                    <p className="text-xl text-white/90 leading-relaxed">{cards[currentIndex].answer}</p>
                    <div className="mt-10 flex gap-4">
                      <button className="p-3 rounded-full bg-destructive/20 text-destructive hover:bg-destructive transition-colors">
                        <X className="w-6 h-6" />
                      </button>
                      <button className="p-3 rounded-full bg-accent/20 text-accent hover:bg-accent transition-colors" onClick={(e) => { e.stopPropagation(); nextCard(); }}>
                        <Check className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <button 
                  onClick={nextCard}
                  className="flex items-center gap-3 px-8 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-sm font-bold uppercase tracking-widest"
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