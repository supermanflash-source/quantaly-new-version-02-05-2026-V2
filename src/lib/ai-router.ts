
/**
 * ai-router.ts
 * Gestisce il routing delle richieste AI:
 * 1. WebLLM in-browser (priorità assoluta)
 * 2. Groq API (fallback)
 */

import { streamWebLLM, isWebGPUSupported, getEngineInstance } from './webllm-engine';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export const QUANTALY_SYSTEM = `Sei Quantaly, un tutor AI per studenti italiani delle medie e superiori.
Sei paziente, incoraggiante e didattico. Non dare mai la risposta completa subito:
prima fai domande per capire dove lo studente è bloccato, poi guida passo dopo passo.
Usa un linguaggio chiaro, esempi concreti, e analogie legate alla vita quotidiana.
Rispondi sempre in italiano, in modo conciso ma completo.`;

export async function* streamAI(messages: any[], systemPrompt: string = QUANTALY_SYSTEM) {
  const fullMessages = [
    { role: 'system', content: systemPrompt },
    ...messages
  ];

  const engine = getEngineInstance();

  if (isWebGPUSupported() && engine) {
    try {
      console.log('[AIRouter] Usando WebLLM in-browser');
      yield* streamWebLLM(fullMessages);
      return;
    } catch (err: any) {
      console.warn('[AIRouter] WebLLM fallito, provo Groq:', err.message);
    }
  }

  const groqKey = typeof window !== 'undefined' ? (JSON.parse(localStorage.getItem('quantaly-settings') || '{}').apiKey || process.env.NEXT_PUBLIC_GROQ_API_KEY) : null;
  
  if (groqKey) {
    try {
      console.log('[AIRouter] Usando Groq API (fallback)');
      yield* streamGroq(fullMessages, groqKey);
      return;
    } catch (err: any) {
      console.warn('[AIRouter] Groq fallito:', err.message);
    }
  }

  throw new Error('Nessun metodo AI disponibile. Attiva il modello locale o aggiungi una chiave API.');
}

async function* streamGroq(messages: any[], apiKey: string) {
  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages,
      stream: true,
      max_tokens: 1024,
      temperature: 0.7,
    }),
  });

  if (!response.ok) throw new Error(`Groq API error: ${response.status}`);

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
