
/**
 * ai-router.ts
 * Gestisce il routing delle richieste AI:
 * 1. Groq API Cloud (con rotazione chiavi e strategie intelligenti)
 * 2. WebLLM in-browser (priorità privacy)
 */

import { streamWebLLM, isWebGPUSupported, getEngineInstance } from './webllm-engine';
import { toast } from '@/hooks/use-toast';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export const QUANTALY_SYSTEM = `Sei Quantaly, un tutor AI per studenti italiani (13-18 anni). 
Il tuo tono è energetico, motivante e amichevole. Non dare mai la soluzione subito. 
Fai domande guida brevi. Rispondi sempre in italiano in modo conciso ma completo.`;

export const SYSTEM_PROMPTS = {
  tutor: `${QUANTALY_SYSTEM} Modalità TUTOR ATTIVA.`,
  summarizer: `${QUANTALY_SYSTEM} Modalità RIASSUNTO: Usa Markdown, titoli H2/H3 e liste.`,
  math: `${QUANTALY_SYSTEM} Modalità MATH: Passo dopo passo con KaTeX (es. $$x^2$$).`,
  analogies: `${QUANTALY_SYSTEM} Modalità ANALOGIE: Usa metafore da sport, gaming o musica.`,
  flashcards: `${QUANTALY_SYSTEM} Modalità FLASHCARDS: Domanda: [Testo] | Risposta: [Testo].`,
  translator: `${QUANTALY_SYSTEM} Modalità TRADUTTORE: Aggiungi note grammaticali "pro-tip".`,
  quiz: `${QUANTALY_SYSTEM} Modalità QUIZ: 5 domande MC, spiega perché le sbagliate sono errate.`,
  simulator: `${QUANTALY_SYSTEM} Modalità SIMULATORE: Sei un prof simpatico. Una domanda alla volta.`,
  teacherMode: `${QUANTALY_SYSTEM} Modalità TEACHER: Genera Varianti A e B equivalenti.`,
  conceptMap: `${QUANTALY_SYSTEM} Modalità MAPPA: Struttura gerarchica indentata ad albero.`,
  multiLevel: `${QUANTALY_SYSTEM} Modalità LIVELLI: Spiega a 10 anni, studente ed esperto.`,
  criticalAnalysis: `${QUANTALY_SYSTEM} Modalità DEBUNKING: Trova bias e punti deboli nel testo.`,
};

// Stato interno per la rotazione delle chiavi
let currentKeyIndex = 0;

export async function* streamAI(messages: any[], systemPrompt: string = QUANTALY_SYSTEM) {
  const settingsStr = typeof window !== 'undefined' ? localStorage.getItem('quantaly-settings') : null;
  const settings = settingsStr ? JSON.parse(settingsStr) : {};

  const useCloud = settings.aiMode === 'cloud';
  const apiKeys = Array.isArray(settings.apiKeys) ? settings.apiKeys : [];
  const model = settings.selectedModel || 'llama-3.3-70b-versatile';
  const rotationStrategy = settings.rotationStrategy || 'round-robin'; // 'round-robin' | 'failover'
  const showNotifications = settings.showKeyNotifications !== false;

  const fullMessages = [
    { role: 'system', content: systemPrompt },
    ...messages
  ];

  // TIER 1: CLOUD GROQ
  if (useCloud && apiKeys.length > 0) {
    let attempts = 0;
    const maxAttempts = rotationStrategy === 'failover' ? apiKeys.length : 1;

    while (attempts < maxAttempts) {
      // Strategia Round Robin: cambia ad ogni richiesta
      if (rotationStrategy === 'round-robin') {
        currentKeyIndex = (currentKeyIndex + 1) % apiKeys.length;
      }

      const key = apiKeys[currentKeyIndex % apiKeys.length];
      
      try {
        if (showNotifications && apiKeys.length > 1) {
          console.log(`[AIRouter] Utilizzo chiave #${(currentKeyIndex % apiKeys.length) + 1}`);
        }
        
        yield* streamGroq(fullMessages, key, model);
        return; // Successo

      } catch (err: any) {
        attempts++;
        // Se è un errore di Rate Limit (429) e abbiamo altre chiavi, facciamo failover
        if (err.message.includes('429') && apiKeys.length > 1 && attempts < apiKeys.length) {
          currentKeyIndex = (currentKeyIndex + 1) % apiKeys.length;
          if (showNotifications) {
            toast({
              title: "Switch Chiave API",
              description: `Limite raggiunto. Passaggio alla chiave #${(currentKeyIndex % apiKeys.length) + 1}...`,
            });
          }
          continue; // Riprova con la prossima chiave
        }
        throw err; // Altrimenti lancia l'errore
      }
    }
  }

  // TIER 2: WEBLLM (Fallback se Cloud non disponibile o fallito)
  const engine = getEngineInstance();
  if (isWebGPUSupported() && engine) {
    try {
      yield* streamWebLLM(fullMessages);
      return;
    } catch (err: any) {
      console.warn('[AIRouter] Fallback locale fallito:', err.message);
    }
  }

  throw new Error('Nessun motore AI configurato correttamente.');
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
    const msg = errorData.error?.message || `Errore ${response.status}`;
    // Includiamo lo status code per permettere al router di fare failover su 429
    throw new Error(`${response.status}: ${msg}`);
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
