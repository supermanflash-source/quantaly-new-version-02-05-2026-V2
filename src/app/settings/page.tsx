"use client";

import React, { useState, useEffect } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { 
  Palette, 
  Type, 
  Key, 
  Plus,
  Trash2,
  Save, 
  Sparkles,
  Globe,
  Cpu,
  Brain,
  RefreshCw,
  Bell
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';
import { AIModelSetup } from '@/components/AIModelSetup';

const GROQ_MODELS = [
  { id: 'llama-3.1-8b-instant', label: 'Llama 3.1 8B', speed: '560 T/sec' },
  { id: 'llama-3.3-70b-versatile', label: 'Llama 3.3 70B', speed: '280 T/sec' },
  { id: 'mixtral-8x7b-32768', label: 'Mixtral 8x7b', speed: '500 T/sec' },
  { id: 'gemma2-9b-it', label: 'Gemma 2 9B', speed: '1000 T/sec' },
];

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    textSize: 15,
    theme: 'deep-space',
    aiMode: 'local',
    apiKeys: [] as string[],
    selectedModel: 'llama-3.3-70b-versatile',
    rotationStrategy: 'round-robin',
    showKeyNotifications: true,
  });

  const [newKey, setNewKey] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('quantaly-settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSettings(prev => ({ 
          ...prev, 
          ...parsed,
          apiKeys: Array.isArray(parsed.apiKeys) ? parsed.apiKeys : []
        }));
      } catch (e) {
        console.error("Errore caricamento impostazioni:", e);
      }
    }
  }, []);

  const addKey = (keyToAdd: string) => {
    const cleanKey = keyToAdd.trim();
    if (!cleanKey) return;
    if (settings.apiKeys.includes(cleanKey)) {
      setNewKey('');
      return;
    }
    const updatedKeys = [...settings.apiKeys, cleanKey];
    setSettings(prev => ({ ...prev, apiKeys: updatedKeys }));
    setNewKey('');
  };

  const removeKey = (index: number) => {
    const updated = settings.apiKeys.filter((_, i) => i !== index);
    setSettings({ ...settings, apiKeys: updated });
  };

  const handleSave = () => {
    let finalKeys = [...settings.apiKeys];
    if (newKey.trim() && !finalKeys.includes(newKey.trim())) {
      finalKeys.push(newKey.trim());
    }

    const finalSettings = { 
      ...settings, 
      apiKeys: finalKeys 
    };

    localStorage.setItem('quantaly-settings', JSON.stringify(finalSettings));
    setSettings(finalSettings);
    setNewKey('');
    
    const html = document.documentElement;
    html.style.fontSize = finalSettings.textSize + 'px';
    html.classList.remove('dark', 'theme-solarized');
    if (finalSettings.theme === 'solarized') {
      html.classList.add('theme-solarized');
    } else {
      html.classList.add('dark');
    }

    window.dispatchEvent(new Event('quantaly-settings-updated'));
    window.dispatchEvent(new Event('storage'));

    toast({
      title: "Configurazione Salvata",
      description: `Motore: ${finalSettings.aiMode === 'local' ? 'GPU Locale' : 'Cloud (' + finalSettings.rotationStrategy + ')'}`,
    });
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />
      
      <main className="lg:pl-64 pt-20 min-h-screen">
        <div className="p-4 lg:p-10 max-w-6xl mx-auto space-y-10 lg:space-y-16">
          <header className="animate-slide-up space-y-4">
            <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-[0.3em] text-[9px]">
              <Sparkles className="w-3 h-3" /> Pannello di Controllo
            </div>
            <h1 className="text-2xl lg:text-4xl lg:text-5xl font-black tracking-tighter leading-tight lg:leading-none uppercase">
              Impostazioni <span className="text-primary neon-text italic">Sistema</span>
            </h1>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="lg:col-span-8 space-y-6 lg:space-y-10">
              
              <section className="glass-card p-6 lg:p-10 border-primary/20 bg-primary/[0.01]">
                <div className="flex items-center gap-4 mb-8 lg:mb-12">
                  <div className="p-3 lg:p-4 rounded-2xl bg-primary/10 border border-primary/20 text-primary neon-glow">
                    <Brain className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-lg lg:text-xl font-black uppercase tracking-tight">Motore di Intelligenza</h2>
                    <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest">Scegli la tua sorgente AI</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 mb-10 lg:mb-12">
                  <button 
                    onClick={() => setSettings({ ...settings, aiMode: 'local' })}
                    className={cn(
                      "p-6 lg:p-8 rounded-2xl border-2 transition-all text-left group",
                      settings.aiMode === 'local' ? "border-primary bg-primary/10" : "border-white/5 bg-white/5 opacity-50 hover:opacity-100"
                    )}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Cpu className={cn("w-5 h-5", settings.aiMode === 'local' ? "text-primary" : "text-white/40")} />
                      <span className="font-black text-xs lg:text-sm uppercase tracking-widest">GPU Locale</span>
                    </div>
                    <p className="text-[10px] text-white/40 leading-relaxed uppercase font-bold">Privacy totale. Nessun dato inviato fuori dal browser.</p>
                  </button>

                  <button 
                    onClick={() => setSettings({ ...settings, aiMode: 'cloud' })}
                    className={cn(
                      "p-6 lg:p-8 rounded-2xl border-2 transition-all text-left group",
                      settings.aiMode === 'cloud' ? "border-primary bg-primary/10" : "border-white/5 bg-white/5 opacity-50 hover:opacity-100"
                    )}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Globe className={cn("w-5 h-5", settings.aiMode === 'cloud' ? "text-primary" : "text-white/40")} />
                      <span className="font-black text-xs lg:text-sm uppercase tracking-widest">Groq Cloud</span>
                    </div>
                    <p className="text-[10px] text-white/40 leading-relaxed uppercase font-bold">Velocità estrema. Modelli fino a 70B parametri.</p>
                  </button>
                </div>

                {settings.aiMode === 'local' ? (
                  <AIModelSetup />
                ) : (
                  <div className="space-y-8 lg:space-y-12 animate-slide-up">
                    <div className="space-y-4 lg:space-y-6">
                      <label className="text-[9px] font-black uppercase tracking-[0.3em] text-primary flex items-center gap-2">
                        <Key className="w-3 h-3" /> Groq Key Vault ({settings.apiKeys.length})
                      </label>
                      <div className="flex gap-3">
                        <input 
                          type="password"
                          value={newKey}
                          onChange={(e) => setNewKey(e.target.value)}
                          placeholder="Incolla la tua chiave gsk_..."
                          className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs lg:text-sm outline-none focus:border-primary transition-all font-mono"
                        />
                        <button onClick={() => addKey(newKey)} className="p-4 bg-primary text-white rounded-2xl neon-glow hover:scale-110 transition-all active:scale-95">
                          <Plus className="w-6 h-6" />
                        </button>
                      </div>
                      
                      <div className="flex flex-wrap gap-3 pt-2">
                        {settings.apiKeys.map((key, i) => (
                          <div key={i} className="flex items-center gap-4 px-4 py-3 bg-white/5 border border-white/10 rounded-xl group hover:border-primary/30 transition-all">
                            <span className="text-[10px] font-mono text-white/40">...{key.slice(-8)}</span>
                            <button onClick={() => removeKey(i)} className="text-white/20 hover:text-primary transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 border-t border-white/5 pt-10 lg:pt-12">
                      <div className="space-y-6">
                        <label className="text-[9px] font-black uppercase tracking-[0.3em] text-primary flex items-center gap-2">
                          <RefreshCw className="w-3 h-3" /> Strategia Vault
                        </label>
                        <select 
                          value={settings.rotationStrategy}
                          onChange={(e) => setSettings({...settings, rotationStrategy: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-[10px] lg:text-xs outline-none focus:border-primary font-bold uppercase tracking-widest cursor-pointer"
                        >
                          <option value="round-robin">Round Robin (Rotazione continua)</option>
                          <option value="failover">Failover (Cambia alla saturazione)</option>
                        </select>
                        <p className="text-[9px] text-white/30 leading-relaxed uppercase font-bold px-2">
                          {settings.rotationStrategy === 'round-robin' 
                            ? "Alterna le chiavi ad ogni singola richiesta." 
                            : "Cambia chiave solo se la precedente è satura."}
                        </p>
                      </div>

                      <div className="space-y-6">
                        <label className="text-[9px] font-black uppercase tracking-[0.3em] text-primary flex items-center gap-2">
                          <Bell className="w-3 h-3" /> Feedback Vault
                        </label>
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Notifiche switch</span>
                          <Switch 
                            checked={settings.showKeyNotifications} 
                            onCheckedChange={(checked) => setSettings({...settings, showKeyNotifications: checked})}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6 border-t border-white/5 pt-10">
                      <label className="text-[9px] font-black uppercase tracking-[0.3em] text-primary block">Modello Cloud Predefinito</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {GROQ_MODELS.map((model) => (
                          <button
                            key={model.id}
                            onClick={() => setSettings({ ...settings, selectedModel: model.id })}
                            className={cn(
                              "p-5 rounded-2xl border text-left transition-all relative overflow-hidden group",
                              settings.selectedModel === model.id ? "border-primary bg-primary/5" : "border-white/5 bg-white/5 opacity-50 hover:opacity-100"
                            )}
                          >
                            <div className="font-black text-[10px] lg:text-xs uppercase mb-1 group-hover:text-primary transition-colors">{model.label}</div>
                            <div className="text-[9px] text-white/30 font-mono tracking-tighter uppercase font-bold">{model.speed}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              <section className="glass-card p-6 lg:p-10 space-y-10 lg:space-y-12 animate-slide-up">
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                  <div className="p-3 lg:p-4 rounded-2xl bg-primary/10 border border-primary/20 text-primary">
                    <Palette className="w-6 h-6" />
                  </div>
                  <h2 className="text-lg lg:text-xl font-black tracking-tight uppercase">Ambiente di Studio</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
                        <Type className="w-3.5 h-3.5" /> Scaling Testi
                      </label>
                      <span className="text-primary font-mono font-black text-sm">{settings.textSize}px</span>
                    </div>
                    <Slider 
                      value={[settings.textSize]} 
                      onValueChange={(v) => setSettings({...settings, textSize: v[0]})} 
                      max={18} min={13} step={1}
                    />
                  </div>

                  <div className="space-y-8">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">Tema Visivo</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => setSettings({...settings, theme: 'deep-space'})}
                        className={cn("p-4 lg:p-5 rounded-2xl border-2 transition-all text-center", settings.theme === 'deep-space' ? "border-primary bg-primary/10" : "border-white/5 bg-white/5 opacity-50")}
                      >
                        <span className="font-black text-[10px] uppercase block">Deep Space</span>
                      </button>
                      <button 
                        onClick={() => setSettings({...settings, theme: 'solarized'})}
                        className={cn("p-4 lg:p-5 rounded-2xl border-2 transition-all text-center", settings.theme === 'solarized' ? "border-primary bg-primary/10" : "border-white/5 bg-white/5 opacity-50")}
                      >
                        <span className="font-black text-[10px] uppercase block">Solarized</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <div className="lg:col-span-4">
              <div className="glass-card p-6 lg:p-10 space-y-8 lg:space-y-10 lg:sticky lg:top-24 border-primary/20 bg-primary/[0.02]">
                <div className="space-y-4 text-center">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-[2rem] bg-primary/20 flex items-center justify-center mx-auto text-primary neon-glow">
                    <Save className="w-8 h-8 lg:w-10 lg:h-10" />
                  </div>
                  <h3 className="font-black uppercase tracking-widest text-sm lg:text-base">Salva Config</h3>
                  <p className="text-[10px] text-white/40 uppercase font-bold leading-relaxed">Applica le modifiche al tuo Quantaly Hub personale.</p>
                </div>

                <button 
                  onClick={handleSave}
                  className="w-full py-5 bg-primary text-white font-black rounded-2xl neon-glow hover:scale-[1.05] active:scale-[0.95] transition-all flex items-center justify-center gap-3 text-xs lg:text-sm uppercase tracking-widest shadow-[0_0_30px_rgba(255,45,120,0.3)]"
                >
                  Aggiorna Sistema
                </button>
                
                <div className="pt-6 border-t border-white/5">
                  <p className="text-[9px] text-white/20 uppercase font-bold leading-relaxed text-center">
                    Tutte le impostazioni sono salvate nel tuo browser e non lasciano mai il dispositivo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}