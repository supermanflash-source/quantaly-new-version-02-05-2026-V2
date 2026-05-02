"use client";

import React from 'react';
import { Zap, Smartphone, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#05040a] flex flex-col md:flex-row overflow-hidden">
      {/* Decorative nebula for login */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[150px] rounded-full animate-pulse" />
      </div>

      <div className="flex-1 flex flex-col justify-center p-12 lg:p-24 space-y-10 relative z-10">
        <div className="flex items-center gap-3 animate-slide-up">
          <div className="w-12 h-12 rounded-2xl bg-primary neon-glow flex items-center justify-center">
            <Zap className="text-white w-7 h-7" fill="white" />
          </div>
          <span className="text-3xl font-black tracking-tighter neon-text">QUANTALY</span>
        </div>
        
        <div className="space-y-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
          <h1 className="text-6xl lg:text-8xl font-black leading-tight tracking-tighter">
            Studia con <br /><span className="text-primary italic">Superpoteri.</span>
          </h1>
          <p className="text-white/50 text-xl max-w-lg leading-relaxed font-medium">
            L'unica piattaforma AI pensata per il successo degli studenti italiani. 15+ strumenti per dominare ogni esame.
          </p>
        </div>

        <div className="flex gap-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="px-6 py-4 glass-card border-white/5 flex items-center gap-4">
            <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Tutor AI Online</span>
          </div>
          <div className="px-6 py-4 glass-card border-white/5 flex items-center gap-4">
            <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Nebula Cloud Sync</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
        <div className="glass-card p-10 w-full max-w-md space-y-10 border-primary/20 animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="text-center space-y-2">
            <h3 className="text-3xl font-black">Benvenuto</h3>
            <p className="text-white/40 text-sm font-semibold uppercase tracking-widest">Inizia la tua sessione</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] ml-1">Email dello studente</label>
              <input 
                type="email" 
                placeholder="nome@universita.it"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all text-white font-medium"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] ml-1">Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all text-white font-medium"
              />
            </div>
          </div>

          <Link 
            href="/" 
            className="w-full py-5 bg-primary text-white font-black rounded-2xl neon-glow hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 text-lg uppercase tracking-tighter"
          >
            Entra nel Futuro
            <ArrowRight className="w-5 h-5" />
          </Link>

          <div className="pt-6 border-t border-white/5 space-y-4">
            <button className="w-full py-4 glass-card text-white/60 hover:text-white transition-all text-xs font-bold flex items-center justify-center gap-3 uppercase tracking-widest">
              <Smartphone className="w-4 h-4" />
              Accesso Rapido con QR
            </button>
            <p className="text-center text-[10px] text-white/20 uppercase tracking-[0.3em] font-bold">
              Non hai un account? <span className="text-primary/60 cursor-pointer hover:text-primary transition-colors">Registrati Ora</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}