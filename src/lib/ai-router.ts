
/**
 * ai-router.ts
 * Gestisce il routing delle richieste AI:
 * 1. Groq API Cloud (priorità potenza, se configurato)
 * 2. WebLLM in-browser (priorità privacy, se attivato)
 */

import { streamWebLLM, isWebGPUSupported, getEngineInstance } from './webllm-engine';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export const QUANTALY_SYSTEM = `Sei Quantaly, un tutor AI per studenti italiani (13-18 anni). 
Il tuo tono è energetico, motivante e amichevole. Non essere troppo formale.
Usa un linguaggio moderno ma sempre educativo. Rispondi sempre in italiano in modo conciso ma completo.`;

export const SYSTEM_PROMPTS = {
  tutor: `${QUANTALY_SYSTEM} 
    Modalità TUTOR: Non dare mai la soluzione subito. Fai domande guida brevi per stimolare il ragionamento dello studente. Celebra ogni piccolo progresso.`,
  summarizer: `${QUANTALY_SYSTEM} 
    Modalità RIASSUNTO: Crea una sintesi super chiara in Markdown. Usa titoli H2 e H3 e punti elenco per rendere il testo facilissimo da studiare.`,
  math: `${QUANTALY_SYSTEM} 
    Modalità MATH: Risolvi il problema passo dopo passo. Spiega il "perché" di ogni calcolo. Usa KaTeX per le formule (es. $$x = y^2$$).`,
  analogies: `${QUANTALY_SYSTEM} 
    Modalità ANALOGIE: Spiega i concetti complessi usando metafore tratte da sport, videogiochi, serie TV o musica.`,
  flashcards: `${QUANTALY_SYSTEM} 
    Modalità FLASHCARDS: Genera coppie di domanda/risposta basate sul testo. Formato: Domanda: [Testo] | Risposta: [Testo]. Sii conciso.`,
  translator: `${QUANTALY_SYSTEM} 
    Modalità TRADUTTORE: Traduci accuratamente e aggiungi una nota grammaticale "pro-tip" per imparare meglio la lingua.`,
  quiz: `${QUANTALY_SYSTEM} 
    Modalità QUIZ: Genera 5 domande a scelta multipla. Per ogni risposta sbagliata, spiega brevemente perché non è corretta.`,
  simulator: `${QUANTALY_SYSTEM} 
    Modalità SIMULATORE: Sei un professore simpatico ma esigente. Fai una domanda alla volta. Dopo la risposta, dai un feedback e passa alla successiva.`,
  teacherMode: `${QUANTALY_SYSTEM} 
    Modalità TEACHER: Genera due varianti di una verifica (Variante A e Variante B) con lo stesso livello di difficoltà partendo da un testo. Ogni variante deve avere 3 domande diverse ma equivalenti.`,
  conceptMap: `${QUANTALY_SYSTEM} 
    Modalità MAPPA: Trasforma il testo in una struttura gerarchica ad albero. Usa il formato indentato per indicare i livelli: [Nodo Principale] -> [Sotto-nodo] -> [Dettaglio].`,
  multiLevel: `${QUANTALY_SYSTEM} 
    Modalità LIVELLI: Spiega il concetto in 3 modi: 1) Come se avessi 10 anni (semplicissimo), 2) Per uno studente (standard), 3) Per un esperto (dettagliato).`,
  criticalAnalysis: `${QUANTALY_SYSTEM} 
    Modalità DEBUNKING: Analizza il testo e trova 3 punti deboli, potenziali bias dell'autore o affermazioni che richiedono ulteriori prove. Sii oggettivo e critico.`
};

// Indice per la rotazione delle chiavi
let keyRotationIndex = 0;

export async function* streamAI(messages: any[], systemPrompt: string = QUANTALY_SYSTEM) {
  const settingsStr = typeof window !== 'undefined' ? localStorage.getItem('quantaly-settings') : null;
  const settings = settingsStr ? JSON.parse(settingsStr) : {};

  const useCloud = settings.aiMode === 'cloud';
  const apiKeys = Array.isArray(settings.apiKeys) ? settings.apiKeys : [];
  const model = settings.selectedModel || 'llama-3.3-70b-versatile';

  const fullMessages = [
    { role: 'system', content: systemPrompt },
    ...messages
  ];

  // TIER 1: CLOUD GROQ (Se selezionato E ci sono chiavi)
  if (useCloud && apiKeys.length > 0) {
    try {
      // Rotazione intelligente della chiave
      const key = apiKeys[keyRotationIndex % apiKeys.length];
      keyRotationIndex++;
      
      console.log(`[AIRouter] Tentativo Cloud Groq con modello: ${model}`);
      yield* streamGroq(fullMessages, key, model);
      return;
    } catch (err: any) {
      console.warn('[AIRouter] Groq fallito, provo fallback locale:', err.message);
    }
  }

  // TIER 2: WEBLLM (Browser GPU)
  const engine = getEngineInstance();
  if (isWebGPUSupported() && engine) {
    try {
      console.log(`[AIRouter] Inferenza Locale attiva`);
      yield* streamWebLLM(fullMessages);
      return;
    } catch (err: any) {
      console.warn('[AIRouter] WebLLM fallito:', err.message);
    }
  }

  throw new Error('Nessun motore AI configurato. Vai nelle Impostazioni e attiva l\'AI Locale o inserisci una chiave Groq.');
}

async function* streamGroq(messages: any[], apiKey: string, model: string) {
  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model,
      messages,
      stream: true,
      max_tokens: 2048,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(`Errore Groq: ${errorData.error?.message || response.status}`);
  }

  const reader = response.body?.getReader();
  if (!reader) return;

  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      if (!line.startsWith('data: ')) continue;
      const data = line.slice(6).trim();
      if (data === '[DONE]') return;
      try {
        const parsed = JSON.parse(data);
        const content = parsed.choices?.[0]?.delta?.content;
        if (content) yield content;
      } catch {}
    }
  }
}
