"use client";

import React, { useState, useEffect } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { 
  Palette, 
  Type, 
  Code2, 
  Key, 
  Cpu, 
  Bell, 
  ShieldCheck, 
  Save, 
  RotateCcw,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';
import { AIModelSetup } from '@/components/AIModelSetup';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    textSize: 16,
    notifications: true,
    devMode: false,
    apiKey: '',
    selectedModel: 'gemini-2.0-flash',
    theme: 'deep-space'
  });

  useEffect(() => {
    const saved = localStorage.getItem('quantaly-settings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('quantaly-settings', JSON.stringify(settings));
    
    const html = document.documentElement;
    html.style.fontSize = settings.textSize + 'px';
    
    html.classList.remove('dark', 'theme-solarized');
    if (settings.theme === 'solarized') {
      html.classList.add('theme-solarized');
    } else {
      html.classList.add('dark');
    }

    toast({
      title: "Configurazione Salvata",
      description: `Profilo aggiornato: ${settings.theme === 'solarized' ? 'Solarized' : 'Deep Space'} @ ${settings.textSize}px`,
    });
  };

  const reset = () => {
    if (confirm('Vuoi ripristinare i parametri di fabbrica?')) {
      localStorage.removeItem('quantaly-settings');
      localStorage.removeItem('tutor-chat');
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-5xl mx-auto space-y-12">
          <header className="animate-slide-up flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-[0.3em] text-[9px]">
                <Sparkles className="w-3 h-3" /> Pannello di Controllo
              </div>
              <h1 className="text-4xl font-black tracking-tighter">
                Control <span className="text-primary neon-text">Center</span>
              </h1>
              <p className="text-foreground/40 text-sm font-medium">Personalizza il tuo ambiente di studio intelligente.</p>
            </div>
            <button onClick={reset} className="flex items-center gap-2 text-[10px] font-bold opacity-30 hover:opacity-100 transition-all uppercase tracking-widest p-4 glass-card border-none">
              <RotateCcw className="w-3.5 h-3.5" /> Reset Dati
            </button>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              {/* HUB AI SECTION */}
              <section className="animate-slide-up" style={{ animationDelay: '50ms' }}>
                <AIModelSetup />
              </section>

              {/* INTERFACCIA SECTION */}
              <section className="glass-card p-10 space-y-10 animate-slide-up" style={{ animationDelay: '100ms' }}>
                <div className="flex items-center gap-4 border-b border-foreground/5 pb-6">
                  <Palette className="w-5 h-5 text-primary" />
                  <h2 className="text-xl font-black tracking-tight">Interfaccia</h2>
                </div>

                <div className="space-y-10">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 flex items-center gap-2">
                        <Type className="w-3.5 h-3.5" /> Grandezza Testi
                      </label>
                      <span className="text-primary font-mono font-black text-lg">{settings.textSize}px</span>
                    </div>
                    <Slider 
                      value={[settings.textSize]} 
                      onValueChange={(v) => setSettings({...settings, textSize: v[0]})} 
                      max={22} 
                      min={12} 
                      step={1}
                      className="cursor-pointer"
                    />
                    <div className="flex justify-between text-[8px] text-foreground/20 font-black uppercase tracking-widest">
                      <span>Compatto</span>
                      <span>Standard</span>
                      <span>Accessibile</span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 block">Scegli il tuo Tema</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <button 
                        onClick={() => setSettings({...settings, theme: 'deep-space'})}
                        className={cn(
                          "relative p-6 rounded-3xl border-2 transition-all text-left group",
                          settings.theme === 'deep-space' ? "border-primary bg-primary/10" : "border-foreground/5 bg-foreground/5 opacity-40 hover:opacity-100"
                        )}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-black text-base">DEEP SPACE</span>
                          {settings.theme === 'deep-space' && <CheckCircle2 className="w-4 h-4 text-primary" />}
                        </div>
                        <div className="flex gap-2">
                          <div className="w-5 h-5 rounded-full bg-[#8b5cf6]" />
                          <div className="w-5 h-5 rounded-full bg-[#06b6d4]" />
                        </div>
                      </button>

                      <button 
                        onClick={() => setSettings({...settings, theme: 'solarized'})}
                        className={cn(
                          "relative p-6 rounded-3xl border-2 transition-all text-left group",
                          settings.theme === 'solarized' ? "border-primary bg-primary/10" : "border-foreground/5 bg-foreground/5 opacity-40 hover:opacity-100"
                        )}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-black text-base">SOLARIZED</span>
                          {settings.theme === 'solarized' && <CheckCircle2 className="w-4 h-4 text-primary" />}
                        </div>
                        <div className="flex gap-2">
                          <div className="w-5 h-5 rounded-full bg-[#f97316]" />
                          <div className="w-5 h-5 rounded-full bg-[#14b8a6]" />
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* DEV MODE SECTION */}
              <section className={cn(
                "glass-card p-10 transition-all duration-500",
                settings.devMode ? "border-accent/30 bg-accent/[0.02]" : "opacity-60"
              )}>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <Code2 className="w-5 h-5 text-accent" />
                    <div>
                      <h2 className="text-xl font-black tracking-tight">Kernel Sviluppatore</h2>
                      <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest">Configura API esterne personalizzate</p>
                    </div>
                  </div>
                  <Switch checked={settings.devMode} onCheckedChange={(v) => setSettings({...settings, devMode: v})} />
                </div>

                {settings.devMode && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-top-3 duration-500">
                    <div className="space-y-3">
                      <label className="text-[9px] font-black uppercase tracking-[0.3em] text-accent flex items-center gap-2">
                        <Key className="w-3 h-3" /> Groq/Gemini API Key
                      </label>
                      <input 
                        type="password"
                        value={settings.apiKey}
                        onChange={(e) => setSettings({...settings, apiKey: e.target.value})}
                        placeholder="gsk_..."
                        className="w-full bg-foreground/5 border border-foreground/10 rounded-2xl px-6 py-4 outline-none focus:border-accent transition-all font-mono text-xs"
                      />
                    </div>
                  </div>
                )}
              </section>
            </div>

            <div className="lg:col-span-4 space-y-8">
              {/* SIDE PANEL */}
              <div className="glass-card p-8 space-y-8 sticky top-24">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Bell className="w-4 h-4 text-primary" />
                      <span className="font-black text-[10px] uppercase tracking-widest">Notifiche</span>
                    </div>
                    <Switch checked={settings.notifications} onCheckedChange={(v) => setSettings({...settings, notifications: v})} />
                  </div>
                </div>

                <div className="pt-6 border-t border-foreground/5 space-y-6">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-4 h-4 text-accent" />
                    <span className="font-black text-[10px] uppercase tracking-widest">Stato Account</span>
                  </div>
                  <div className="p-4 bg-foreground/5 rounded-2xl space-y-3">
                    <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest">Quota Mensile</p>
                    <div className="h-1.5 w-full bg-foreground/10 rounded-full overflow-hidden">
                      <div className="h-full bg-primary neon-glow w-[88%]" />
                    </div>
                    <div className="flex justify-between text-[9px] font-mono">
                      <span className="text-primary font-bold">PRO UNLIMITED</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleSave}
                  className="w-full py-4 bg-primary text-primary-foreground font-black rounded-3xl neon-glow hover:scale-[1.03] active:scale-[0.97] transition-all flex items-center justify-center gap-3 text-base uppercase tracking-tight"
                >
                  <Save className="w-5 h-5" />
                  Salva Core
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}