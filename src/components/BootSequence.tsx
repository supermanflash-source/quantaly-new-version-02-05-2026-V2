"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap } from 'lucide-react';

export function BootSequence() {
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('INITIALIZING CORE...');

  useEffect(() => {
    const sequence = [
      { t: 'LOADING NEURAL_NETWORKS...', d: 400 },
      { t: 'ESTABLISHING SECURE_LINK...', d: 800 },
      { t: 'CONFIGURING WebGPU_ACCELERATOR...', d: 1200 },
      { t: 'SYSTEM_READY.', d: 1600 },
    ];

    sequence.forEach((s) => {
      setTimeout(() => setText(s.t), s.d);
    });

    setTimeout(() => setLoading(false), 2200);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-[#05040a] flex flex-col items-center justify-center p-6"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-24 h-24 bg-primary neon-glow rounded-3xl flex items-center justify-center mb-8"
          >
            <Zap className="text-white w-12 h-12" fill="white" />
          </motion.div>
          
          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-black tracking-[0.2em] text-white">QUANTALY</h2>
            <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] font-mono text-primary animate-pulse">{text}</span>
              <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2 }}
                  className="h-full bg-primary"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
