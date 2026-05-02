/**
 * webllm-engine.ts
 * Motore di inferenza AI completamente in-browser usando WebGPU.
 * Supporta modelli MLC/WebLLM da Hugging Face.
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
    label: "Super Leggero (SmolLM2)",
    sizeMB: 380,
    minVRAM_GB: 0,
    description: "Ideale per tablet e PC datati. Risposte istantanee."
  },
  fast: {
    id: "Llama-3.2-1B-Instruct-q4f32_1-MLC",
    label: "Equilibrato (Llama 3.2 1B)",
    sizeMB: 880,
    minVRAM_GB: 2,
    description: "Ottimo per la maggior parte dei laptop. Buona intelligenza."
  },
  balanced: {
    id: "Llama-3.2-3B-Instruct-q4f16_1-MLC",
    label: "Intelligente (Llama 3.2 3B)",
    sizeMB: 1900,
    minVRAM_GB: 4,
    description: "Richiede una buona scheda video. Molto preciso nelle spiegazioni."
  },
  quality: {
    id: "Qwen2.5-7B-Instruct-q4f16_1-MLC",
    label: "Genio (Qwen 2.5 7B)",
    sizeMB: 4500,
    minVRAM_GB: 6,
    description: "Il massimo della potenza. Per PC gaming o workstation moderne."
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
      const config = Object.values(MODEL_CONFIGS).find(m => m.id === modelId);
      onProgress({
        progress: report.progress,
        text: report.text,
        loadedMB: Math.round(report.progress * (config?.sizeMB || 1000))
      });
    }
  });

  engineModelId = modelId;
  return engineInstance;
}

export async function* streamWebLLM(messages: any[], opts: any = {}) {
  if (!engineInstance) {
    throw new Error("AI non inizializzata. Scegli un modello per iniziare.");
  }

  const completion = await engineInstance.chat.completions.create({
    messages,
    stream: true,
    temperature: opts.temperature ?? 0.7,
    max_tokens: opts.maxTokens ?? 1024,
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
