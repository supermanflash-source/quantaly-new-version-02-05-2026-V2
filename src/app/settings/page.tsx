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
  Sparkles,
  Database
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';
import { AIModelSetup } from '@/components/AIModelSetup';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    textSize: 15,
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
      title: "Core Aggiornato",
      description: `Profilo: ${settings.theme === 'solarized' ? 'Solarized' : 'Deep Space'} @ ${settings.textSize}px`,
    });
  };

  const reset = () => {
    if (confirm('Vuoi resettare i dati?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-5xl mx-auto space-y-10">
          <header className="animate-slide-up flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-[0.3em] text-[9px]">
                <Sparkles className="w-3 h-3" /> Control Center
              </div>
              <h1 className="text-3xl font-black tracking-tighter uppercase">
                Impostazioni <span className="text-primary neon-text">Piattaforma</span>
              </h1>
              <p className="text-foreground/40 text-[11px] font-bold uppercase tracking-widest">Personalizza il tuo ambiente di studio intelligente.</p>
            </div>
            <button onClick={reset} className="flex items-center gap-2 text-[9px] font-black opacity-30 hover:opacity-100 transition-all uppercase tracking-widest p-3 glass-card border-none">
              <RotateCcw className="w-3.5 h-3.5" /> Wipe Locale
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
                  <h2 className="text-lg font-black tracking-tight uppercase">Interfaccia & Temi</h2>
                </div>

                <div className="space-y-10">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 flex items-center gap-2">
                        <Type className="w-3.5 h-3.5" /> Scaling Testi (rem)
                      </label>
                      <span className="text-primary font-mono font-black text-base">{settings.textSize}px</span>
                    </div>
                    <Slider 
                      value={[settings.textSize]} 
                      onValueChange={(v) => setSettings({...settings, textSize: v[0]})} 
                      max={20} 
                      min={12} 
                      step={1}
                      className="cursor-pointer"
                    />
                    <div className="flex justify-between text-[8px] text-foreground/20 font-black uppercase tracking-widest">
                      <span>Pro</span>
                      <span>Standard</span>
                      <span>Large</span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 block">Mood Visivo</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button 
                        onClick={() => setSettings({...settings, theme: 'deep-space'})}
                        className={cn(
                          "relative p-5 rounded-2xl border-2 transition-all text-left group overflow-hidden",
                          settings.theme === 'deep-space' ? "border-primary bg-primary/10" : "border-foreground/5 bg-foreground/5 opacity-50"
                        )}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-black text-xs uppercase">Deep Space</span>
                          {settings.theme === 'deep-space' && <CheckCircle2 className="w-4 h-4 text-primary" />}
                        </div>
                        <p className="text-[9px] text-white/40 uppercase tracking-widest">Nebulosa Viola/Blu</p>
                      </button>

                      <button 
                        onClick={() => setSettings({...settings, theme: 'solarized'})}
                        className={cn(
                          "relative p-5 rounded-2xl border-2 transition-all text-left group overflow-hidden",
                          settings.theme === 'solarized' ? "border-primary bg-primary/10" : "border-foreground/5 bg-foreground/5 opacity-50"
                        )}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-black text-xs uppercase">Solarized</span>
                          {settings.theme === 'solarized' && <CheckCircle2 className="w-4 h-4 text-primary" />}
                        </div>
                        <p className="text-[9px] text-foreground/40 uppercase tracking-widest">Caldo Accademico</p>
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
                      <h2 className="text-lg font-black tracking-tight uppercase">Developer Mode</h2>
                      <p className="text-[9px] font-bold text-foreground/30 uppercase tracking-widest">Iniezione API Key & Debug</p>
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
                        className="w-full bg-foreground/5 border border-foreground/10 rounded-xl px-6 py-3 outline-none focus:border-accent transition-all font-mono text-[10px]"
                      />
                    </div>
                  </div>
                )}
              </section>
            </div>

            <div className="lg:col-span-4 space-y-8">
              <div className="glass-card p-8 space-y-8 sticky top-24">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Bell className="w-4 h-4 text-primary" />
                      <span className="font-black text-[10px] uppercase tracking-widest">Alerts App</span>
                    </div>
                    <Switch checked={settings.notifications} onCheckedChange={(v) => setSettings({...settings, notifications: v})} />
                  </div>
                </div>

                <div className="pt-6 border-t border-foreground/5 space-y-6">
                  <div className="flex items-center gap-3">
                    <Database className="w-4 h-4 text-accent" />
                    <span className="font-black text-[10px] uppercase tracking-widest">Storage Locale</span>
                  </div>
                  <div className="p-4 bg-foreground/5 rounded-2xl space-y-3">
                    <p className="text-[8px] font-black text-foreground/20 uppercase tracking-widest">Memoria Utilizzata</p>
                    <div className="h-1.5 w-full bg-foreground/10 rounded-full overflow-hidden">
                      <div className="h-full bg-accent neon-glow w-[12%]" />
                    </div>
                    <p className="text-[9px] font-mono text-accent">12.4 MB / 500 MB</p>
                  </div>
                </div>

                <button 
                  onClick={handleSave}
                  className="w-full py-4 bg-primary text-primary-foreground font-black rounded-2xl neon-glow hover:scale-[1.03] active:scale-[0.97] transition-all flex items-center justify-center gap-3 text-sm uppercase tracking-tight"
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