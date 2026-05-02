
"use client";

import React, { useState, useEffect } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { 
  Palette, 
  Type, 
  Code2, 
  Key, 
  Plus,
  Trash2,
  Save, 
  RotateCcw,
  CheckCircle2,
  Sparkles,
  Zap,
  Globe,
  Cpu,
  Brain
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
    aiMode: 'local', // 'local' | 'cloud'
    apiKeys: [] as string[],
    selectedModel: 'llama-3.3-70b-versatile',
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
      if (cleanKey === newKey) setNewKey('');
      return;
    }
    const updatedKeys = [...settings.apiKeys, cleanKey];
    setSettings(prev => ({ ...prev, apiKeys: updatedKeys }));
    setNewKey('');
    return updatedKeys;
  };

  const removeKey = (index: number) => {
    const updated = settings.apiKeys.filter((_, i) => i !== index);
    setSettings({ ...settings, apiKeys: updated });
  };

  const handleSave = () => {
    // Se c'è una chiave scritta ma non aggiunta, aggiungila ora automaticamente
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
    
    // Applica stili globali
    const html = document.documentElement;
    html.style.fontSize = finalSettings.textSize + 'px';
    html.classList.remove('dark', 'theme-solarized');
    if (finalSettings.theme === 'solarized') {
      html.classList.add('theme-solarized');
    } else {
      html.classList.add('dark');
    }

    // Notifica tutto il sito del cambiamento
    window.dispatchEvent(new Event('quantaly-settings-updated'));
    window.dispatchEvent(new Event('storage')); // Per compatibilità con altri listener

    toast({
      title: "Configurazione Salvata",
      description: `Motore attivo: ${finalSettings.aiMode === 'local' ? 'GPU Locale' : 'Groq Cloud (' + finalKeys.length + ' chiavi)'}`,
    });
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
                <Sparkles className="w-3 h-3" /> Pannello di Controllo
              </div>
              <h1 className="text-3xl font-black tracking-tighter uppercase">
                Impostazioni <span className="text-primary neon-text">Sistema</span>
              </h1>
              <p className="text-foreground/40 text-[10px] font-bold uppercase tracking-widest italic">Personalizza il tuo ambiente di studio.</p>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              
              {/* SEZIONE AI MODE */}
              <section className="glass-card p-8 border-primary/20 bg-primary/[0.01]">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <Brain className="w-6 h-6 text-primary" />
                    <div>
                      <h2 className="text-lg font-black uppercase tracking-tight">Motore di Intelligenza</h2>
                      <p className="text-[9px] text-white/30 uppercase font-bold tracking-widest">Scegli la sorgente della tua AI</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <button 
                    onClick={() => setSettings({ ...settings, aiMode: 'local' })}
                    className={cn(
                      "p-6 rounded-2xl border-2 transition-all text-left group relative overflow-hidden",
                      settings.aiMode === 'local' ? "border-primary bg-primary/10" : "border-white/5 bg-white/5 opacity-50"
                    )}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <Cpu className={cn("w-5 h-5", settings.aiMode === 'local' ? "text-primary" : "text-white/40")} />
                      <span className="font-black text-xs uppercase tracking-widest">GPU Locale</span>
                    </div>
                    <p className="text-[9px] text-white/40 leading-relaxed uppercase font-medium">100% Privacy. Zero Server. I dati non lasciano il PC.</p>
                    {settings.aiMode === 'local' && <CheckCircle2 className="absolute top-4 right-4 w-4 h-4 text-primary shadow-glow" />}
                  </button>

                  <button 
                    onClick={() => setSettings({ ...settings, aiMode: 'cloud' })}
                    className={cn(
                      "p-6 rounded-2xl border-2 transition-all text-left group relative overflow-hidden",
                      settings.aiMode === 'cloud' ? "border-primary bg-primary/10" : "border-white/5 bg-white/5 opacity-50"
                    )}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <Globe className={cn("w-5 h-5", settings.aiMode === 'cloud' ? "text-primary" : "text-white/40")} />
                      <span className="font-black text-xs uppercase tracking-widest">Groq Cloud</span>
                    </div>
                    <p className="text-[9px] text-white/40 leading-relaxed uppercase font-medium">Velocità Turbo. Modelli LLM giganti. Richiede API Key.</p>
                    {settings.aiMode === 'cloud' && <CheckCircle2 className="absolute top-4 right-4 w-4 h-4 text-primary shadow-glow" />}
                  </button>
                </div>

                {settings.aiMode === 'local' ? (
                  <AIModelSetup />
                ) : (
                  <div className="space-y-6 animate-slide-up">
                    <div className="space-y-4">
                      <label className="text-[9px] font-black uppercase tracking-[0.3em] text-primary flex items-center gap-2">
                        <Key className="w-3 h-3" /> Groq Vault (Multi-Key)
                      </label>
                      <div className="flex gap-2">
                        <input 
                          type="password"
                          value={newKey}
                          onChange={(e) => setNewKey(e.target.value)}
                          placeholder="Inserisci gsk_..."
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-primary transition-all font-mono"
                        />
                        <button 
                          onClick={() => addKey(newKey)} 
                          className="p-3 bg-primary text-white rounded-xl hover:scale-105 transition-all shadow-lg active:scale-95"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                      
                      {settings.apiKeys.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {settings.apiKeys.map((key, i) => (
                            <div key={i} className="flex items-center gap-3 px-3 py-2 bg-white/5 border border-white/10 rounded-xl group hover:border-primary/40 transition-colors">
                              <span className="text-[10px] font-mono text-white/40">gsk_...{key.slice(-4)}</span>
                              <button onClick={() => removeKey(i)} className="text-destructive/40 hover:text-destructive transition-colors">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      <label className="text-[9px] font-black uppercase tracking-[0.3em] text-primary block">Seleziona Modello Cloud</label>
                      <div className="grid grid-cols-2 gap-3">
                        {GROQ_MODELS.map((model) => (
                          <button
                            key={model.id}
                            onClick={() => setSettings({ ...settings, selectedModel: model.id })}
                            className={cn(
                              "p-4 rounded-xl border text-left transition-all",
                              settings.selectedModel === model.id ? "border-primary bg-primary/5" : "border-white/5 bg-white/5 opacity-50"
                            )}
                          >
                            <div className="font-black text-[10px] uppercase mb-1">{model.label}</div>
                            <div className="text-[9px] text-white/30 font-mono tracking-tighter">{model.speed}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* SEZIONE AMBIENTE */}
              <section className="glass-card p-10 space-y-10 animate-slide-up">
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                  <Palette className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-black tracking-tight uppercase">Stile di Studio</h2>
                </div>

                <div className="space-y-10">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
                        <Type className="w-3.5 h-3.5" /> Grandezza Testi
                      </label>
                      <span className="text-primary font-mono font-black text-sm">{settings.textSize}px</span>
                    </div>
                    <Slider 
                      value={[settings.textSize]} 
                      onValueChange={(v) => setSettings({...settings, textSize: v[0]})} 
                      max={18} 
                      min={13} 
                      step={1}
                      className="cursor-pointer"
                    />
                  </div>

                  <div className="space-y-6">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">Profilo Visivo</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => setSettings({...settings, theme: 'deep-space'})}
                        className={cn(
                          "p-5 rounded-2xl border-2 transition-all text-left",
                          settings.theme === 'deep-space' ? "border-primary bg-primary/10" : "border-white/5 bg-white/5 opacity-50"
                        )}
                      >
                        <span className="font-black text-xs uppercase block mb-1">Deep Space</span>
                        <span className="text-[9px] text-white/30 uppercase font-bold tracking-widest">Neon Pink / Black</span>
                      </button>

                      <button 
                        onClick={() => setSettings({...settings, theme: 'solarized'})}
                        className={cn(
                          "p-5 rounded-2xl border-2 transition-all text-left",
                          settings.theme === 'solarized' ? "border-primary bg-primary/10" : "border-white/5 bg-white/5 opacity-50"
                        )}
                      >
                        <span className="font-black text-xs uppercase block mb-1">Solarized</span>
                        <span className="text-[9px] text-white/30 uppercase font-bold tracking-widest">Caldo Accademico</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <div className="lg:col-span-4">
              <div className="glass-card p-8 space-y-8 sticky top-24 border-primary/20 bg-primary/[0.02]">
                <div className="space-y-6 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto text-primary neon-glow">
                    <Save className="w-8 h-8" />
                  </div>
                  <h3 className="font-black uppercase tracking-widest text-sm">Pronto all'Azione?</h3>
                  <p className="text-[10px] text-white/40 uppercase font-bold leading-relaxed">Le tue preferenze vengono salvate esclusivamente nel tuo browser per garantire la massima privacy dei tuoi dati.</p>
                </div>

                <button 
                  onClick={handleSave}
                  className="w-full py-5 bg-primary text-white font-black rounded-2xl neon-glow hover:scale-[1.03] active:scale-[0.97] transition-all flex items-center justify-center gap-3 text-xs uppercase tracking-widest"
                >
                  Salva Modifiche
                </button>

                <button 
                  onClick={() => window.location.reload()} 
                  className="w-full py-3 text-[9px] font-black opacity-30 hover:opacity-100 transition-all uppercase tracking-[0.3em] flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Ricarica Sistema
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
