
"use client";

/**
 * AIModelSetup.tsx
 * Banner che guida l'utente ad attivare il modello AI locale.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAI } from '@/hooks/useAI';
import { Cpu, Download, Check, AlertTriangle, Zap, Info, ChevronDown, ChevronUp } from 'lucide-react';

export function AIModelSetup({ onReady }: { onReady?: () => void }) {
  const {
    localModelStatus,
    downloadProgress,
    downloadText,
    selectedModel,
    webGPUSupported,
    activateLocalModel,
    models,
  } = useAI();

  const [showModelPicker, setShowModelPicker] = useState(false);

  if (localModelStatus === 'ready') {
    if (onReady) onReady();
    return (
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neon-green"
      >
        <Check className="w-3 h-3" /> AI Locale Attiva: {selectedModel?.label || 'Modello Ottimizzato'}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-8 max-w-lg w-full border-primary/20 bg-primary/[0.02]"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary neon-glow">
          <Cpu className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-black tracking-tight">AI Browser Native</h3>
          <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Esecuzione Locale su GPU</p>
        </div>
      </div>

      <div className="space-y-6">
        <p className="text-sm text-white/60 leading-relaxed">
          Attiva l'intelligenza artificiale direttamente nel tuo browser. Nessun dato lascia il tuo dispositivo, privacy al 100% e zero latenza.
        </p>

        <div className={cn(
          "p-4 rounded-xl border text-xs font-bold flex items-center gap-3",
          webGPUSupported ? "bg-neon-green/10 border-neon-green/30 text-neon-green" : "bg-destructive/10 border-destructive/30 text-destructive"
        )}>
          {webGPUSupported === null ? <Info className="w-4 h-4 animate-pulse" /> : webGPUSupported ? <Check className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
          {webGPUSupported === null ? "Verifica compatibilità..." : webGPUSupported ? "WebGPU Disponibile: Il tuo PC è pronto." : "WebGPU non rilevata: Verrà usato Groq API."}
        </div>

        {localModelStatus === 'idle' && (
          <div className="space-y-4">
            <button
              onClick={() => setShowModelPicker(!showModelPicker)}
              className="w-full flex justify-between items-center px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-white/40 hover:text-white transition-all"
            >
              Opzioni Modello {showModelPicker ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            <AnimatePresence>
              {showModelPicker && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden space-y-2"
                >
                  {Object.entries(models).map(([key, model]) => (
                    <button
                      key={key}
                      onClick={() => activateLocalModel(key)}
                      className="w-full p-4 glass-card border-white/5 hover:border-primary/50 text-left transition-all group"
                    >
                      <div className="flex justify-between mb-1">
                        <span className="font-black text-sm group-hover:text-primary">{model.label}</span>
                        <span className="text-[10px] text-primary font-mono">{model.sizeMB}MB</span>
                      </div>
                      <p className="text-[10px] text-white/30">{model.description}</p>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => activateLocalModel()}
              className="w-full py-4 bg-primary text-white font-black rounded-2xl neon-glow flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all text-sm uppercase tracking-tighter"
            >
              <Zap className="w-5 h-5" />
              Rileva e Attiva AI Locale
            </button>
          </div>
        )}

        {(localModelStatus === 'detecting' || localModelStatus === 'downloading') && (
          <div className="space-y-4 animate-in fade-in">
            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-primary">
              <span>{downloadText}</span>
              <span>{downloadProgress}%</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary neon-glow"
                initial={{ width: 0 }}
                animate={{ width: `${downloadProgress}%` }}
              />
            </div>
            <p className="text-[9px] text-white/20 uppercase text-center tracking-[0.2em]">
              Solo al primo avvio. I modelli vengono salvati nella cache del browser.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
