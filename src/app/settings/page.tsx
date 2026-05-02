"use client";

import React, { useState } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { 
  Settings, 
  Bell, 
  Type, 
  Palette, 
  Code2, 
  ShieldCheck, 
  Cpu, 
  Key,
  CheckCircle2,
  Save
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

export default function SettingsPage() {
  const [textSize, setTextSize] = useState([16]);
  const [notifications, setNotifications] = useState(true);
  const [devMode, setDevMode] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [selectedModel, setSelectedModel] = useState('gemini-2.0-flash');

  const handleSave = () => {
    toast({
      title: "Impostazioni Salvate",
      description: "Le tue preferenze sono state aggiornate con successo.",
    });
  };

  return (
    <div className="min-h-screen bg-[#05040a]">
      <Sidebar />
      <Navbar />
      
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-5xl mx-auto">
          <header className="mb-10 animate-slide-up">
            <h1 className="text-4xl font-black tracking-tight mb-2">
              Centro <span className="text-primary neon-text">Controllo</span>
            </h1>
            <p className="text-white/50">Personalizza la tua esperienza di studio AI.</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Aspetto */}
              <section className="glass-card p-8 space-y-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
                <div className="flex items-center gap-3 mb-2">
                  <Palette className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-bold uppercase tracking-wider text-white/90">Interfaccia</h3>
                </div>
                
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <label className="text-sm font-bold text-white/40 uppercase tracking-widest">Grandezza Testo</label>
                      <span className="text-primary font-mono">{textSize}px</span>
                    </div>
                    <Slider 
                      value={textSize} 
                      onValueChange={setTextSize} 
                      max={24} 
                      min={12} 
                      step={1} 
                      className="py-4"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <label className="text-sm font-bold text-white/40 uppercase tracking-widest block mb-2 col-span-2">Tema Colore</label>
                    <button className="p-4 rounded-xl border-2 border-primary bg-primary/10 text-left transition-all">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold">Deep Space</span>
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                        <div className="w-3 h-3 rounded-full bg-[#05040a]" />
                        <div className="w-3 h-3 rounded-full bg-accent" />
                      </div>
                    </button>
                    <button className="p-4 rounded-xl border-2 border-white/5 bg-white/5 text-left opacity-40 hover:opacity-100 transition-all">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold">Solarized</span>
                      </div>
                      <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-full bg-orange-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-900" />
                        <div className="w-3 h-3 rounded-full bg-blue-500" />
                      </div>
                    </button>
                  </div>
                </div>
              </section>

              {/* Sviluppatore */}
              <section className="glass-card p-8 space-y-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Code2 className="w-5 h-5 text-accent" />
                    <h3 className="text-xl font-bold uppercase tracking-wider text-white/90">Developer Settings</h3>
                  </div>
                  <Switch checked={devMode} onCheckedChange={setDevMode} />
                </div>

                <div className={cn("space-y-6 transition-all duration-500", !devMode && "opacity-20 pointer-events-none blur-sm")}>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
                      <Key className="w-3 h-3" /> Gemini API Key
                    </label>
                    <input 
                      type="password"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="AIzaSy..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-accent transition-all font-mono"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
                      <Cpu className="w-3 h-3" /> Modello AI
                    </label>
                    <select 
                      value={selectedModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-accent appearance-none cursor-pointer"
                    >
                      <option value="gemini-2.0-flash" className="bg-[#05040a]">Gemini 2.0 Flash (Consigliato)</option>
                      <option value="gemini-1.5-pro" className="bg-[#05040a]">Gemini 1.5 Pro (Precisione Alta)</option>
                      <option value="imagen-3" className="bg-[#05040a]">Imagen 3 (Generazione Immagini)</option>
                    </select>
                  </div>
                </div>
              </section>
            </div>

            <div className="space-y-6">
              {/* Notifiche */}
              <section className="glass-card p-6 animate-slide-up" style={{ animationDelay: '300ms' }}>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-primary" />
                    <span className="font-bold uppercase tracking-widest text-sm text-white/60">Notifiche</span>
                  </div>
                  <Switch checked={notifications} onCheckedChange={setNotifications} />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-white/5">
                    <span className="text-white/40">Promemoria Studio</span>
                    <span className="text-primary font-bold">ATTIVO</span>
                  </div>
                  <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-white/5">
                    <span className="text-white/40">Aggiornamenti AI</span>
                    <span className="text-primary font-bold">ATTIVO</span>
                  </div>
                </div>
              </section>

              {/* Info Sessione */}
              <section className="glass-card p-6 animate-slide-up" style={{ animationDelay: '400ms' }}>
                <div className="flex items-center gap-3 mb-6">
                  <ShieldCheck className="w-5 h-5 text-accent" />
                  <span className="font-bold uppercase tracking-widest text-sm text-white/60">Sessione</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] mb-1">Loggato come</p>
                    <p className="font-mono text-sm">marco.student@quantaly.it</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] mb-1">Token Rimasti</p>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-accent w-[85%]" />
                    </div>
                    <p className="text-right text-[10px] mt-1 text-accent font-bold">850 / 1000</p>
                  </div>
                </div>
              </section>

              <button 
                onClick={handleSave}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl neon-glow hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
              >
                <Save className="w-5 h-5" />
                Salva Modifiche
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}