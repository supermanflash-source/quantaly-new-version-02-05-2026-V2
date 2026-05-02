"use client";

import React, { useState, useEffect } from 'react';
import { Zap, Smartphone, CheckCircle, RefreshCw } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [qrState, setQrState] = useState<'generating' | 'ready' | 'scanned' | 'authenticated'>('ready');
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    if (qrState === 'ready' && countdown > 0) {
      const timer = setInterval(() => setCountdown(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (countdown === 0) {
      handleRegenerate();
    }
  }, [countdown, qrState]);

  const handleRegenerate = () => {
    setQrState('generating');
    setTimeout(() => {
      setQrState('ready');
      setCountdown(60);
    }, 1000);
  };

  const simulateScan = () => {
    setQrState('scanned');
    setTimeout(() => {
      setQrState('authenticated');
    }, 2000);
  };

  if (qrState === 'authenticated') {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-6">
        <div className="glass-card p-10 max-w-md w-full text-center space-y-6 animate-slide-up">
          <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(0,255,157,0.3)]">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-extrabold">Accesso Eseguito</h2>
          <p className="text-white/60">Ti stiamo reindirizzando alla tua dashboard personalizzata...</p>
          <Link href="/" className="block w-full py-4 bg-primary text-white font-bold rounded-xl neon-glow hover:scale-105 transition-all">
            Vai alla Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col md:flex-row">
      <div className="flex-1 flex flex-col justify-center p-12 lg:p-24 space-y-8">
        <div className="flex items-center gap-3 animate-slide-up">
          <div className="w-10 h-10 rounded-xl bg-primary neon-glow flex items-center justify-center">
            <Zap className="text-white w-6 h-6" fill="white" />
          </div>
          <span className="text-2xl font-black tracking-tighter neon-text">QUANTALY</span>
        </div>
        
        <div className="space-y-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight">
            Studia <span className="text-primary">Meglio</span>,<br />Non di Più.
          </h1>
          <p className="text-white/50 text-xl max-w-lg leading-relaxed">
            L'assistente AI definitivo per studenti. 15 funzioni intelligenti per superare ogni esame con successo.
          </p>
        </div>

        <div className="flex gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="p-4 glass-card border-white/5 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-white/60">Tutor AI Attivo</span>
          </div>
          <div className="p-4 glass-card border-white/5 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-white/60">Cloud Sync Ready</span>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white/5 flex items-center justify-center p-6 lg:p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        
        <div className="glass-card p-8 w-full max-w-sm relative z-10 animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold mb-2">Accesso Rapido</h3>
            <p className="text-white/40 text-sm">Scansiona il QR con il tuo telefono</p>
          </div>

          <div className="relative group cursor-pointer" onClick={simulateScan}>
            <div className={cn(
              "aspect-square rounded-2xl border-2 border-white/10 p-6 flex items-center justify-center transition-all duration-500",
              qrState === 'ready' ? "bg-white/5 hover:border-primary/50" : "bg-black/40 blur-sm"
            )}>
              <div className="w-full h-full bg-white/10 rounded-lg flex items-center justify-center relative">
                {/* Simulated QR Code SVG */}
                <svg viewBox="0 0 100 100" className="w-full h-full text-white/80 p-4">
                  <rect x="0" y="0" width="20" height="20" fill="currentColor" />
                  <rect x="80" y="0" width="20" height="20" fill="currentColor" />
                  <rect x="0" y="80" width="20" height="20" fill="currentColor" />
                  <rect x="10" y="10" width="10" height="10" fill="black" />
                  <rect x="80" y="10" width="10" height="10" fill="black" />
                  <rect x="10" y="80" width="10" height="10" fill="black" />
                  <path d="M40 0h10v10H40zm20 0h10v10H60zM40 20h10v10H40zm20 20h10v10H60zM0 40h10v10H0zm20 40h10v10H20zm40 40h10v10H60zm20 20h10v10H80z" fill="currentColor" />
                </svg>
                {qrState === 'scanned' && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 rounded-lg z-20">
                    <Loader2 className="w-8 h-8 text-primary animate-spin mb-2" />
                    <span className="text-xs font-bold uppercase">Verifica...</span>
                  </div>
                )}
                {qrState === 'generating' && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 rounded-lg z-20">
                    <RefreshCw className="w-8 h-8 text-primary animate-spin mb-2" />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white/40">
              <span>Il QR scade tra</span>
              <span className="text-primary">{countdown}s</span>
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-1000" 
                style={{ width: `${(countdown/60)*100}%` }}
              />
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/5 flex flex-col gap-4">
            <button className="w-full py-4 glass-card text-white/60 hover:text-white transition-all text-sm font-bold flex items-center justify-center gap-2">
              <Smartphone className="w-4 h-4" />
              Accedi con il cellulare
            </button>
            <p className="text-center text-[10px] text-white/20 uppercase tracking-widest leading-loose">
              Scansionando accetti i <Link href="/terms" className="text-primary/50 hover:text-primary underline">Termini di Servizio</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Loader2({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}