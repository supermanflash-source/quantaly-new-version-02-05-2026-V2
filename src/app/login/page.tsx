
"use client";

import React, { useState } from 'react';
import { Zap, ArrowRight, Mail, Lock, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { 
  signInWithEmailAndPassword, 
  signInWithPopup,
  getAuth
} from 'firebase/auth';
import { app, googleProvider } from '@/lib/firebase';
import { toast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const router = useRouter();
  const auth = getAuth(app);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Errore Accesso',
        description: error.code === 'auth/invalid-credential' 
          ? 'Email o password errate.' 
          : 'Chiave API non valida o errore di configurazione. Verifica la Console Firebase.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      router.push('/');
      toast({
        title: 'Accesso Eseguito',
        description: 'Bentornato su Quantaly.',
      });
    } catch (error: any) {
      console.error("Google Auth Error:", error);
      let errorMessage = "Impossibile completare l'accesso con Google.";
      
      if (error.code === 'auth/unauthorized-domain') {
        errorMessage = "Questo dominio non è autorizzato nella Console Firebase. Aggiungi l'URL attuale ai 'Authorized Domains'.";
      } else if (error.code === 'auth/api-key-not-valid') {
        errorMessage = "La chiave API di Firebase non è valida. Controlla la configurazione nel progetto.";
      } else if (error.code === 'auth/popup-closed-by-user') {
        errorMessage = "Hai chiuso il popup prima di completare l'accesso.";
      }

      toast({
        variant: 'destructive',
        title: 'Errore Autenticazione',
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05040a] flex flex-col md:flex-row overflow-hidden selection:bg-primary/30 text-white">
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[150px] rounded-full animate-pulse" />
      </div>

      <div className="flex-1 flex flex-col justify-center p-8 lg:p-24 space-y-10 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-12 h-12 rounded-2xl bg-primary neon-glow flex items-center justify-center">
            <Zap className="text-white w-7 h-7" fill="white" />
          </div>
          <span className="text-3xl font-black tracking-tighter neon-text">QUANTALY</span>
        </motion.div>
        
        <div className="space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black leading-tight tracking-tighter uppercase"
          >
            Accesso <br /><span className="text-primary italic">Autorizzato.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-lg max-w-lg leading-relaxed font-bold uppercase tracking-tight"
          >
            Inserisci le tue credenziali per caricare i moduli neurali e accedere alla tua console di studio privata.
          </motion.p>
        </div>

        <div className="flex gap-4">
          <div className="px-5 py-3 glass-card border-white/5 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[8px] font-black uppercase tracking-widest text-white/40">Neural Link: Standby</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4 lg:p-12 relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-8 lg:p-12 w-full max-w-md space-y-8 border-primary/20 bg-black/40 backdrop-blur-2xl"
        >
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-black uppercase tracking-tight">Login Sistema</h3>
            <p className="text-white/20 text-[9px] font-black uppercase tracking-[0.3em]">Identificazione Richiesta</p>
          </div>

          <form onSubmit={handleEmailLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                <Mail className="w-3 h-3" /> Email
              </label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nome@universita.it"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-primary transition-all text-white font-bold text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                <Lock className="w-3 h-3" /> Password
              </label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-primary transition-all text-white font-bold text-sm"
              />
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-primary text-white font-black rounded-xl neon-glow hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 text-sm uppercase tracking-widest disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
              Inizializza Sessione
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
            <div className="relative flex justify-center text-[8px] font-black uppercase tracking-widest text-white/10 bg-transparent px-2">Oppure</div>
          </div>

          <button 
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full py-4 glass-card border-white/10 text-white/60 hover:text-white hover:border-primary/30 transition-all text-[10px] font-black flex items-center justify-center gap-3 uppercase tracking-widest"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-4 h-4" alt="Google" />
            Accedi con Google
          </button>

          <p className="text-center text-[9px] text-white/20 uppercase tracking-[0.2em] font-black pt-4">
            Accesso riservato. Contatta il sistema per un invito.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
