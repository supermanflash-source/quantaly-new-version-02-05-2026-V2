
/**
 * useAI.ts — Hook React principale per l'AI di Quantaly (WebLLM + Browser GPU)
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

export function useAI() {
  const [localModelStatus, setLocalModelStatus] = useState<'idle' | 'detecting' | 'downloading' | 'ready' | 'error'>('idle');
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadText, setDownloadText] = useState('');
  const [selectedModel, setSelectedModel] = useState<ModelConfig | null>(null);
  const [webGPUSupported, setWebGPUSupported] = useState<boolean | null>(null);

  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef(false);

  useEffect(() => {
    setWebGPUSupported(isWebGPUSupported());
    const engine = getEngineInstance();
    if (engine) setLocalModelStatus('ready');
  }, []);

  const activateLocalModel = useCallback(async (modelKey: string | null = null) => {
    setLocalModelStatus('detecting');
    setError(null);

    try {
      let modelConfig: ModelConfig;
      if (modelKey && MODEL_CONFIGS[modelKey]) {
        modelConfig = MODEL_CONFIGS[modelKey];
      } else {
        modelConfig = await detectOptimalModel();
        if (!modelConfig) throw new Error('WebGPU non disponibile');
      }

      setSelectedModel(modelConfig);
      setLocalModelStatus('downloading');
      setDownloadText(`Preparazione ${modelConfig.label}...`);

      await initWebLLM(modelConfig.id, ({ progress, text }) => {
        setDownloadProgress(Math.round(progress * 100));
        setDownloadText(text || `Caricamento ${modelConfig.label}...`);
      });

      setLocalModelStatus('ready');
      setDownloadProgress(100);
      setDownloadText('Modello pronto!');

    } catch (err: any) {
      setLocalModelStatus('error');
      setError(err.message);
    }
  }, []);

  const stream = useCallback(async (
    messages: any[],
    systemPrompt: string = QUANTALY_SYSTEM,
    onChunk: (chunk: string) => void = () => {},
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

  const abort = useCallback(() => {
    abortRef.current = true;
    setIsGenerating(false);
  }, []);

  return {
    localModelStatus,
    downloadProgress,
    downloadText,
    selectedModel,
    webGPUSupported,
    isGenerating,
    error,
    activateLocalModel,
    stream,
    generate,
    abort,
    models: MODEL_CONFIGS,
  };
}
