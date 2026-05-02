/**
 * ai-router.ts
 * Gestisce il routing delle richieste AI:
 * 1. WebLLM in-browser (priorità assoluta)
 * 2. Groq API (fallback)
 */

import { streamWebLLM, isWebGPUSupported, getEngineInstance } from './webllm-engine';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export const QUANTALY_SYSTEM = `Sei Quantaly, un tutor AI per studenti italiani. 
Il tuo tono è energetico, motivante e accessibile (target 13-18 anni). 
Non essere troppo formale, usa un linguaggio moderno ma educativo. 
Rispondi sempre in italiano.`;

// Prompt specifici per ogni funzione
export const SYSTEM_PROMPTS = {
  tutor: `${QUANTALY_SYSTEM} 
    Modalità TUTOR: Non dare mai la soluzione subito. Fai domande guida per aiutare lo studente a ragionare.`,
  summarizer: `${QUANTALY_SYSTEM} 
    Modalità RIASSUNTO: Crea un riassunto strutturato in Markdown con titoli H1, H2 e punti elenco.`,
  math: `${QUANTALY_SYSTEM} 
    Modalità MATH: Risolvi i problemi passo dopo passo. Usa KaTeX per le formule (es. $$x = y^2$$).`,
  analogies: `${QUANTALY_SYSTEM} 
    Modalità ANALOGIE: Spiega i concetti usando passioni dello studente come gaming, sport o musica.`,
  flashcards: `${QUANTALY_SYSTEM} 
    Modalità FLASHCARDS: Genera una lista di domande e risposte brevi dal testo fornito. Formato: Domanda: [Testo] | Risposta: [Testo].`,
  translator: `${QUANTALY_SYSTEM} 
    Modalità TRADUTTORE: Traduci accuratamente e aggiungi una breve nota grammaticale interessante.`,
  quiz: `${QUANTALY_SYSTEM} 
    Modalità QUIZ: Genera 5 domande a risposta multipla con 4 opzioni. Indica chiaramente la corretta.`,
  simulator: `${QUANTALY_SYSTEM} 
    Modalità SIMULATORE: Comportati come un professore durante un'interrogazione orale. Fai una domanda alla volta e valuta la risposta.`
};

export async function* streamAI(messages: any[], systemPrompt: string = QUANTALY_SYSTEM) {
  const fullMessages = [
    { role: 'system', content: systemPrompt },
    ...messages
  ];

  const engine = getEngineInstance();

  if (isWebGPUSupported() && engine) {
    try {
      yield* streamWebLLM(fullMessages);
      return;
    } catch (err: any) {
      console.warn('[AIRouter] WebLLM fallito, provo Groq:', err.message);
    }
  }

  // Fallback Groq
  const groqKey = typeof window !== 'undefined' ? (JSON.parse(localStorage.getItem('quantaly-settings') || '{}').apiKey || process.env.NEXT_PUBLIC_GROQ_API_KEY) : null;
  
  if (groqKey) {
    try {
      yield* streamGroq(fullMessages, groqKey);
      return;
    } catch (err: any) {}
  }

  throw new Error('Nessun motore AI pronto. Attiva un modello nelle Impostazioni!');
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

  if (!response.ok) throw new Error(`Errore Groq: ${response.status}`);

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
