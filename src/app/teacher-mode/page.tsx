
"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { ListFilter, Loader2, Sparkles, FileSignature } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { SYSTEM_PROMPTS } from '@/lib/ai-router';
import { toast } from '@/hooks/use-toast';

export default function TeacherModePage() {
  const { generate, isGenerating } = useAI();
  const [text, setText] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!text.trim() || isGenerating) return;
    setResult(null);

    try {
      const promptText = `Genera verifiche speculari (Variante A e Variante B) da questo materiale di studio. Le domande devono essere di difficoltà equivalente ma diverse nella formulazione. Testo:\n\n${text}`;
      const res = await generate([
        { role: 'user', content: promptText }
      ], SYSTEM_PROMPTS.teacherMode);
      setResult(res);
      
      const registry = JSON.parse(localStorage.getItem('quantaly-registry') || '[]');
      registry.push({ 
        tool: 'Teacher Mode', 
        date: new Date().toLocaleDateString(), 
        content: text.substring(0, 50) + '...' 
      });
      localStorage.setItem('quantaly-registry', JSON.stringify(registry.slice(-10)));
    } catch (error: any) {
      toast({ 
        variant: 'destructive', 
        title: 'Motore AI non pronto', 
        description: 'Attiva l\'AI locale o inserisci una chiave Groq nelle Impostazioni.' 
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
              Teacher <span className="text-primary neon-text italic">Mode</span>
            </h1>
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest">Crea verifiche speculari in un click. Ideale per docenti e gruppi di studio.</p>
          </header>

          <div className="space-y-6 animate-slide-up">
            <div className="glass-card p-6 lg:p-8">
              <label className="block text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-4">Materiale della Lezione</label>
              <textarea 
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Incolla qui il testo della lezione o gli argomenti d'esame..."
                className="w-full h-48 bg-white/5 border border-white/10 rounded-2xl p-6 text-white outline-none focus:border-primary transition-all resize-none mb-6 text-xs lg:text-sm"
              />
              <div className="flex justify-end">
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating || !text.trim()}
                  className="w-full lg:w-auto flex items-center justify-center gap-3 px-10 py-4 bg-primary text-white font-black rounded-2xl neon-glow hover:scale-[1.03] active:scale-[0.97] transition-all disabled:opacity-50 text-[11px] uppercase tracking-widest"
                >
                  {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileSignature className="w-4 h-4" />}
                  Genera Varianti
                </button>
              </div>
            </div>

            {result && (
              <div className="glass-card p-6 lg:p-10 animate-slide-up border-primary/20 relative">
                <div className="flex items-center gap-3 mb-8 text-primary">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em]">Verifiche Speculari Pronte</span>
                </div>
                <div className="prose prose-invert max-w-none text-white/80 leading-relaxed text-xs lg:text-sm whitespace-pre-wrap font-sans bg-white/[0.02] p-6 rounded-2xl border border-white/5">
                  {result}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
