
/**
 * webllm-engine.ts
 * Motore di inferenza AI completamente in-browser usando WebGPU.
 * Nessuna chiamata a server durante l'inferenza.
 */

import * as webllm from "@mlc-ai/web-llm";

export interface ModelConfig {
  id: string;
  label: string;
  sizeMB: number;
  minVRAM_GB: number;
  description: string;
}

export const MODEL_CONFIGS: Record<string, ModelConfig> = {
  ultrafast: {
    id: "SmolLM2-360M-Instruct-q4f16_1-MLC",
    label: "Ultra Veloce (360M)",
    sizeMB: 200,
    minVRAM_GB: 0,
    description: "Per tutti i dispositivi, risposta immediata"
  },
  fast: {
    id: "Llama-3.2-1B-Instruct-q4f32_1-MLC",
    label: "Veloce (1B)",
    sizeMB: 700,
    minVRAM_GB: 2,
    description: "Buona qualità, per laptop normali"
  },
  balanced: {
    id: "Llama-3.2-3B-Instruct-q4f16_1-MLC",
    label: "Bilanciato (3B)",
    sizeMB: 1800,
    minVRAM_GB: 4,
    description: "Ottima qualità, per PC con GPU media"
  },
  quality: {
    id: "Llama-3.1-8B-Instruct-q4f32_1-MLC",
    label: "Alta Qualità (8B)",
    sizeMB: 4700,
    minVRAM_GB: 6,
    description: "Qualità massima, per PC con GPU moderna"
  }
};

let engineInstance: webllm.MLCEngineInterface | null = null;
let engineModelId: string | null = null;

export async function detectOptimalModel(): Promise<ModelConfig> {
  if (typeof navigator === 'undefined' || !navigator.gpu) return MODEL_CONFIGS.ultrafast;

  try {
    const adapter = await navigator.gpu.requestAdapter();
    if (!adapter) return MODEL_CONFIGS.ultrafast;
    
    // @ts-ignore
    const info = await adapter.requestAdapterInfo();
    const limits = adapter.limits;
    const estimatedVRAM_GB = limits.maxBufferSize / (1024 ** 3);

    if (estimatedVRAM_GB >= 6) return MODEL_CONFIGS.quality;
    if (estimatedVRAM_GB >= 4) return MODEL_CONFIGS.balanced;
    if (estimatedVRAM_GB >= 2) return MODEL_CONFIGS.fast;
    return MODEL_CONFIGS.ultrafast;
  } catch {
    return MODEL_CONFIGS.ultrafast;
  }
}

export async function initWebLLM(
  modelId: string, 
  onProgress: (report: { progress: number; text: string; loadedMB: number }) => void = () => {}
): Promise<webllm.MLCEngineInterface> {
  if (engineInstance && engineModelId === modelId) {
    return engineInstance;
  }

  if (engineInstance) {
    await engineInstance.unload();
    engineInstance = null;
  }

  engineInstance = await webllm.CreateMLCEngine(modelId, {
    initProgressCallback: (report) => {
      onProgress({
        progress: report.progress,
        text: report.text,
        loadedMB: Math.round(report.progress * (Object.values(MODEL_CONFIGS).find(m => m.id === modelId)?.sizeMB || 1000))
      });
    }
  });

  engineModelId = modelId;
  return engineInstance;
}

export async function* streamWebLLM(messages: any[], opts: any = {}) {
  if (!engineInstance) {
    throw new Error("Engine non inizializzato.");
  }

  const completion = await engineInstance.chat.completions.create({
    messages,
    stream: true,
    temperature: opts.temperature ?? 0.7,
    max_tokens: opts.maxTokens ?? 800,
  });

  for await (const chunk of completion) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) yield content;
  }
}

export function isWebGPUSupported() {
  return typeof navigator !== 'undefined' && !!navigator.gpu;
}

export function getEngineInstance() {
  return engineInstance;
}
