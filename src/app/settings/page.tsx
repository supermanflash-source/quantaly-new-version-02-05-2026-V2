"use client";

import React, { useState, useEffect } from 'react';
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
  Save,
  RotateCcw
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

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
        const parsed = JSON.parse(saved);
        setSettings(parsed);
        // Apply on initial load if not already handled by layout script
        document.documentElement.style.fontSize = parsed.textSize + 'px';
        if (parsed.theme === 'solarized') {
          document.documentElement.classList.add('theme-solarized');
        } else {
          document.documentElement.classList.remove('theme-solarized');
        }
      } catch (e) {}
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('quantaly-settings', JSON.stringify(settings));
    
    // Apply Font Size
    document.documentElement.style.fontSize = settings.textSize + 'px';
    
    // Apply Theme Class
    if (settings.theme === 'solarized') {
      document.documentElement.classList.add('theme-solarized');
    } else {
      document.documentElement.classList.remove('theme-solarized');
    }

    toast({
      title: "Impostazioni Salvate",
      description: "Le tue preferenze sono state aggiornate con successo.",
    });
  };

  const resetSettings = () => {
    const defaults = {
      textSize: 16,
      notifications: true,
      devMode: false,
      apiKey: '',
      selectedModel: 'gemini-2.0-flash',
      theme: 'deep-space'
    };
    setSettings(defaults);
    localStorage.setItem('quantaly-settings', JSON.stringify(defaults));
    
    document.documentElement.style.fontSize = '16px';
    document.documentElement.classList.remove('theme-solarized');

    toast({
      title: "Reset Eseguito",
      description: "Le impostazioni sono tornate ai valori predefiniti.",
    });
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-5xl mx-auto">
          <header className="mb-10 animate-slide-up flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h1 className="text-4xl font-black tracking-tight mb-2">
                Centro <span className="text-primary neon-text">Controllo</span>
              </h1>
              <p className="text-white/50">Personalizza la tua esperienza di studio AI.</p>
            </div>
            <button 
              onClick={resetSettings}
              className="flex items-center gap-2 text-xs font-bold text-white/30 hover:text-white transition-colors uppercase tracking-widest"
            >
              <RotateCcw className="w-3 h-3" /> Ripristina
            </button>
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
                      <label className="text-sm font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
                        <Type className="w-4 h-4" /> Grandezza Testo
                      </label>
                      <span className="text-primary font-mono font-bold">{settings.textSize}px</span>
                    </div>
                    <Slider 
                      value={[settings.textSize]} 
                      onValueChange={(val) => setSettings({...settings, textSize: val[0]})} 
                      max={24} 
                      min={12} 
                      step={1} 
                      className="py-4"
                    />
                    <p className="text-[10px] text-white/30 italic">Modifica la dimensione dei caratteri in tutta l'applicazione.</p>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-bold text-white/40 uppercase tracking-widest block mb-2">Tema Colore</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button 
                        onClick={() => setSettings({...settings, theme: 'deep-space'})}
                        className={cn(
                          "p-4 rounded-xl border-2 transition-all text-left",
                          settings.theme === 'deep-space' ? "border-primary bg-primary/10" : "border-white/5 bg-white/5 opacity-60 hover:opacity-100"
                        )}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-bold">Deep Space</span>
                          {settings.theme === 'deep-space' && <CheckCircle2 className="w-4 h-4 text-primary" />}
                        </div>
                        <div className="flex gap-2">
                          <div className="w-4 h-4 rounded-full bg-primary shadow-lg" />
                          <div className="w-4 h-4 rounded-full bg-[#05040a] border border-white/20" />
                          <div className="w-4 h-4 rounded-full bg-accent" />
                        </div>
                      </button>
                      
                      <button 
                        onClick={() => setSettings({...settings, theme: 'solarized'})}
                        className={cn(
                          "p-4 rounded-xl border-2 transition-all text-left",
                          settings.theme === 'solarized' ? "border-primary bg-primary/10" : "border-white/5 bg-white/5 opacity-60 hover:opacity-100"
                        )}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-bold">Solarized</span>
                          {settings.theme === 'solarized' && <CheckCircle2 className="w-4 h-4 text-primary" />}
                        </div>
                        <div className="flex gap-2">
                          <div className="w-4 h-4 rounded-full bg-orange-600" />
                          <div className="w-4 h-4 rounded-full bg-[#eee8d5] border border-black/10" />
                          <div className="w-4 h-4 rounded-full bg-teal-600" />
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Sviluppatore */}
              <section className="glass-card p-8 space-y-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Code2 className="w-5 h-5 text-accent" />
                    <h3 className="text-xl font-bold uppercase tracking-wider text-white/90">Developer Mode</h3>
                  </div>
                  <Switch 
                    checked={settings.devMode} 
                    onCheckedChange={(val) => setSettings({...settings, devMode: val})} 
                  />
                </div>

                {settings.devMode && (
                  <div className="space-y-6 animate-in slide-in-from-top-2 duration-300">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
                        <Key className="w-3 h-3" /> Gemini API Key
                      </label>
                      <input 
                        type="password"
                        value={settings.apiKey}
                        onChange={(e) => setSettings({...settings, apiKey: e.target.value})}
                        placeholder="AIzaSy..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-accent transition-all font-mono"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
                        <Cpu className="w-3 h-3" /> Modello di Riferimento
                      </label>
                      <select 
                        value={settings.selectedModel}
                        onChange={(e) => setSettings({...settings, selectedModel: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-accent appearance-none cursor-pointer"
                      >
                        <option value="gemini-2.0-flash">Gemini 2.0 Flash (Default)</option>
                        <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                        <option value="gemini-2.0-flash-lite">Gemini 2.0 Flash Lite</option>
                      </select>
                    </div>
                  </div>
                )}
                {!settings.devMode && (
                  <p className="text-xs text-white/20 italic">Attiva il Developer Mode per configurare parametri avanzati dell'AI.</p>
                )}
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
                  <Switch 
                    checked={settings.notifications} 
                    onCheckedChange={(val) => setSettings({...settings, notifications: val})} 
                  />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-white/5">
                    <span className="text-white/40">Push Study Reminders</span>
                    <span className={cn("font-bold px-2 py-0.5 rounded bg-primary/10", settings.notifications ? "text-primary" : "text-white/20")}>
                      {settings.notifications ? 'ON' : 'OFF'}
                    </span>
                  </div>
                </div>
              </section>

              {/* Info Account */}
              <section className="glass-card p-6 animate-slide-up" style={{ animationDelay: '400ms' }}>
                <div className="flex items-center gap-3 mb-6">
                  <ShieldCheck className="w-5 h-5 text-accent" />
                  <span className="font-bold uppercase tracking-widest text-sm text-white/60">Sessione Quantaly</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] mb-1">Identità Corrente</p>
                    <p className="font-mono text-xs">marco.student@quantaly.it</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] mb-2">Token Mensili Consumati</p>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-primary neon-glow w-[68%] transition-all duration-1000" />
                    </div>
                    <p className="text-right text-[10px] mt-2 text-primary font-bold">682 / 1000</p>
                  </div>
                </div>
              </section>

              <button 
                onClick={handleSave}
                className="w-full py-5 bg-primary text-white font-black rounded-2xl neon-glow hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-2xl"
              >
                <Save className="w-5 h-5" />
                Salva Preferenze
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}