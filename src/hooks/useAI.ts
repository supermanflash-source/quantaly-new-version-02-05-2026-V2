/**
 * useAI.ts — Hook globale per gestire l'AI locale nel browser.
 * Utilizza uno stato condiviso esterno per evitare desincronizzazioni tra componenti.
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import {
  initWebLLM,
  detectOptimalModel,
  isWebGPUSupported,
  MODEL_CONFIGS,
  ModelConfig,
  getEngineInstance
} from '@/lib/webllm-engine';
import { streamAI, QUANTALY_SYSTEM } from '@/lib/ai-router';

// Stato globale persistente fuori dal ciclo di vita del componente
let globalStatus: 'idle' | 'detecting' | 'downloading' | 'ready' | 'error' = 'idle';
let globalSelectedModel: ModelConfig | null = null;
let globalDownloadProgress = 0;
let globalDownloadText = '';
const listeners = new Set<(s: any) => void>();

const notify = () => {
  listeners.forEach(l => l({
    status: globalStatus,
    model: globalSelectedModel,
    progress: globalDownloadProgress,
    text: globalDownloadText
  }));
};

export function useAI() {
  const [state, setState] = useState({
    status: globalStatus,
    model: globalSelectedModel,
    progress: globalDownloadProgress,
    text: globalDownloadText
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [webGPUSupported, setWebGPUSupported] = useState<boolean | null>(null);
  const [isGroqActive, setIsGroqActive] = useState(false);
  const abortRef = useRef(false);

  const checkGroqStatus = useCallback(() => {
    if (typeof window !== 'undefined') {
      const settings = JSON.parse(localStorage.getItem('quantaly-settings') || '{}');
      setIsGroqActive(settings.aiMode === 'cloud' && settings.apiKeys?.length > 0);
    }
  }, []);

  useEffect(() => {
    const handler = (newState: any) => setState(newState);
    listeners.add(handler);
    
    setWebGPUSupported(isWebGPUSupported());
    checkGroqStatus();
    
    // Sincronizzazione iniziale se l'engine esiste già
    const engine = getEngineInstance();
    if (engine && globalStatus === 'idle') {
      globalStatus = 'ready';
      notify();
    }

    return () => {
      listeners.delete(handler);
    };
  }, [checkGroqStatus]);

  const activateLocalModel = useCallback(async (modelKey: string | null = null) => {
    globalStatus = 'detecting';
    notify();
    setError(null);

    try {
      let modelConfig: ModelConfig;
      if (modelKey && MODEL_CONFIGS[modelKey]) {
        modelConfig = MODEL_CONFIGS[modelKey];
      } else {
        modelConfig = await detectOptimalModel();
        if (!modelConfig) throw new Error('WebGPU non supportato.');
      }

      globalSelectedModel = modelConfig;
      globalStatus = 'downloading';
      globalDownloadText = `Inizializzazione ${modelConfig.label}...`;
      notify();

      await initWebLLM(modelConfig.id, ({ progress, text }) => {
        globalDownloadProgress = Math.round(progress * 100);
        globalDownloadText = text || `Scaricamento in corso...`;
        notify();
      });

      globalStatus = 'ready';
      globalDownloadProgress = 100;
      globalDownloadText = 'AI Pronta!';
      notify();

    } catch (err: any) {
      globalStatus = 'error';
      setError(err.message);
      notify();
    }
  }, []);

  const stream = useCallback(async (
    messages: any[],
    systemPrompt: string = QUANTALY_SYSTEM,
    onChunk: (chunk: string = "") => void = () => {},
    onDone: () => void = () => {}
  ) => {
    setIsGenerating(true);
    setError(null);
    abortRef.current = false;

    try {
      let fullText = '';
      for await (const chunk of streamAI(messages, systemPrompt)) {
        if (abortRef.current) break;
        fullText += chunk;
        onChunk(chunk);
      }
      onDone();
      return fullText;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const generate = useCallback(async (messages: any[], systemPrompt: string = QUANTALY_SYSTEM) => {
    setIsGenerating(true);
    setError(null);

    try {
      let fullText = '';
      for await (const chunk of streamAI(messages, systemPrompt)) {
        fullText += chunk;
      }
      return fullText;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  return {
    localModelStatus: state.status,
    downloadProgress: state.progress,
    downloadText: state.text,
    selectedModel: state.model,
    webGPUSupported,
    isGroqActive,
    isGenerating,
    error,
    activateLocalModel,
    stream,
    generate,
    models: MODEL_CONFIGS,
  };
}
