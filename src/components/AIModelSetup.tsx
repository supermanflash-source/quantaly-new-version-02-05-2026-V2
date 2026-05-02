"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAI } from '@/hooks/useAI';
import { Brain, Download, Check, AlertTriangle, Zap, Info, ChevronDown, ChevronUp, Cpu } from 'lucide-react';
import { cn } from '@/lib/utils';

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
        className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-emerald-400"
      >
        <Check className="w-3 h-3" /> AI Locale Attiva: {selectedModel?.label}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-6 max-w-lg w-full border-primary/20 bg-primary/[0.02]"
    >
      <div className="flex items-center gap-4 mb-5">
        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary neon-glow">
          <Brain className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold tracking-tight">Scegli il "Cervello" del tuo Tutor</h3>
          <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Gira tutto sul tuo PC, 100% Privato</p>
        </div>
      </div>

      <div className="space-y-5">
        <p className="text-xs text-white/60 leading-relaxed">
          Quantaly usa l'AI direttamente nel tuo browser. Scegli un modello: i file verranno scaricati una sola volta e salvati nella cache.
        </p>

        <div className={cn(
          "p-3 rounded-xl border text-[10px] font-bold flex items-center gap-2",
          webGPUSupported ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-destructive/10 border-destructive/30 text-destructive"
        )}>
          {webGPUSupported === null ? <Info className="w-3 h-3 animate-pulse" /> : webGPUSupported ? <Check className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
          {webGPUSupported === null ? "Controllo il tuo computer..." : webGPUSupported ? "Il tuo PC è pronto per l'AI locale." : "WebGPU non rilevata. Fallback su cloud attivo."}
        </div>

        {localModelStatus === 'idle' && (
          <div className="space-y-3">
            <button
              onClick={() => setShowModelPicker(!showModelPicker)}
              className="w-full flex justify-between items-center px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold text-white/40 hover:text-white transition-all"
            >
              Libreria Modelli AI {showModelPicker ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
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
                      className="w-full p-3 glass-card border-white/5 hover:border-primary/50 text-left transition-all group"
                    >
                      <div className="flex justify-between mb-1">
                        <span className="font-bold text-xs group-hover:text-primary">{model.label}</span>
                        <span className="text-[9px] text-primary font-mono">{model.sizeMB}MB</span>
                      </div>
                      <p className="text-[9px] text-white/30 leading-tight">{model.description}</p>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => activateLocalModel()}
              className="w-full py-3 bg-primary text-white font-bold rounded-xl neon-glow flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all text-xs uppercase tracking-tight"
            >
              <Zap className="w-4 h-4" />
              Attiva AI Consigliata
            </button>
          </div>
        )}

        {(localModelStatus === 'detecting' || localModelStatus === 'downloading') && (
          <div className="space-y-3">
            <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest text-primary">
              <span>{downloadText}</span>
              <span>{downloadProgress}%</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary neon-glow"
                initial={{ width: 0 }}
                animate={{ width: `${downloadProgress}%` }}
              />
            </div>
            <p className="text-[8px] text-white/20 uppercase text-center tracking-[0.1em]">
              I modelli vengono salvati nel browser. Funzionerà anche offline.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
