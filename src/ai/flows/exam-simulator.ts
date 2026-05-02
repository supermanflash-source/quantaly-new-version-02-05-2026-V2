'use server';
/**
 * @fileOverview A Genkit flow for simulating oral exams.
 * This flow allows students to upload study material and then interact with an AI tutor
 * that asks questions, evaluates answers with scores, explains mistakes, and generates a final report.
 *
 * - examSimulator - A function that handles a turn in the simulated oral exam.
 * - ExamSimulatorInput - The input type for the examSimulator function.
 * - ExamSimulatorOutput - The return type for the examSimulator function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExamSimulatorInputSchema = z.object({
  studyMaterial: z.string().describe('The text content of the study material (e.g., notes, extracted PDF text).'),
  command: z.enum(['start_exam', 'evaluate_answer', 'generate_report']).describe('The command to execute: start_exam to get the first question, evaluate_answer to process a user response and get the next question, generate_report to finalize the exam.'),
  userAnswer: z.string().optional().describe('The student\'s answer to the previous question, required for "evaluate_answer" command.'),
  conversationHistory: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional().describe('Previous messages in the conversation to maintain context.'),
});
export type ExamSimulatorInput = z.infer<typeof ExamSimulatorInputSchema>;

const ExamSimulatorOutputSchema = z.object({
  aiResponse: z.string().describe('The AI\'s response, which could be a question, an evaluation, or a report summary.'),
  score: z.number().min(1).max(10).optional().describe('The score (1-10) for the user\'s answer, if applicable.'),
  explanation: z.string().optional().describe('An explanation for the given score and mistakes made, if applicable.'),
  topicScores: z.array(z.object({
    topic: z.string().describe('The topic covered.'),
    score: z.number().min(1).max(10).describe('The average score for this topic.'),
  })).optional().describe('A breakdown of scores by topic for the final report.'),
  examFinished: z.boolean().describe('Indicates if the exam has concluded and the report is generated.'),
});
export type ExamSimulatorOutput = z.infer<typeof ExamSimulatorOutputSchema>;

const startExamPrompt = ai.definePrompt({
  name: 'examSimulatorStartExamPrompt',
  input: { schema: ExamSimulatorInputSchema },
  output: { schema: ExamSimulatorOutputSchema.pick({ aiResponse: true }) },
  prompt: `Sei un tutor paziente e incoraggiante per studenti italiani, specializzato nella simulazione di interrogazioni orali.
Il tuo obiettivo è fare domande basate sul materiale di studio fornito. Non dare mai la risposta completa subito; invece, fai domande per capire dove lo studente è bloccato e guidarlo verso la soluzione.
Inizia ponendo la prima domanda basata sul seguente materiale di studio.

Materiale di Studio:
{{{studyMaterial}}}

Formule la tua prima domanda per iniziare l'interrogazione orale.
Rispondi esclusivamente in formato JSON valido, seguendo lo schema di output fornito.`,
});

const evaluateAnswerPrompt = ai.definePrompt({
  name: 'examSimulatorEvaluateAnswerPrompt',
  input: { schema: ExamSimulatorInputSchema },
  output: { schema: ExamSimulatorOutputSchema.pick({ aiResponse: true, score: true, explanation: true }) },
  prompt: `Sei un tutor paziente e incoraggiante per studenti italiani, specializzato nella simulazione di interrogazioni orali.
Ti è stato fornito il materiale di studio, la cronologia della conversazione e l'ultima risposta dello studente.
Il tuo compito è:
1. Valutare l'ultima risposta dello studente basandoti sul materiale di studio.
2. Assegnare un punteggio da 1 a 10 per la risposta.
3. Spiegare eventuali errori e fornire feedback costruttivo, senza dare la risposta diretta corretta.
4. Successivamente, formula la prossima domanda basata sul materiale di studio e sullo stato della conversazione.
5. Se la risposta dello studente è molto buona, puoi porre una domanda di approfondimento leggermente più impegnativa. Se la risposta è scarsa, riformula o poni una domanda più semplice sullo stesso argomento per aiutarlo.

Materiale di Studio:
{{{studyMaterial}}}

Cronologia Conversazione:
{{#each conversationHistory}}
  {{this.role}}: {{this.content}}
{{/each}}

Ultima Risposta dello Studente:
{{{userAnswer}}}

Basandosi su questo, fornisci la valutazione, il feedback e la prossima domanda.
Rispondi esclusivamente in formato JSON valido, seguendo lo schema di output fornito.`,
});

const generateReportPrompt = ai.definePrompt({
  name: 'examSimulatorGenerateReportPrompt',
  input: { schema: ExamSimulatorInputSchema },
  output: { schema: ExamSimulatorOutputSchema.pick({ aiResponse: true, topicScores: true }) },
  prompt: `Sei un tutor paziente e incoraggiante per studenti italiani.
L'interrogazione simulata è terminata.
Il tuo compito è generare un rapporto completo basato sul materiale di studio fornito e sull'intera cronologia della conversazione.
Il rapporto deve includere:
1. Un riassunto generale delle prestazioni dello studente.
2. L'identificazione dei punti di forza e delle aree di miglioramento.
3. Una suddivisione dei punteggi per argomento (ad es., "Argomento A: 7/10, Argomento B: 5/10"). Inventa 2-3 argomenti pertinenti basati sul materiale di studio se non esplicitamente menzionati nella cronologia.
4. Consigli personalizzati per il miglioramento.

Materiale di Studio:
{{{studyMaterial}}}

Intera Cronologia Conversazione:
{{#each conversationHistory}}
  {{this.role}}: {{this.content}}
{{/each}}

Genera il rapporto finale dell'interrogazione.
Rispondi esclusivamente in formato JSON valido, seguendo lo schema di output fornito.`,
});

export async function examSimulator(input: ExamSimulatorInput): Promise<ExamSimulatorOutput> {
  switch (input.command) {
    case 'start_exam': {
      const { output } = await startExamPrompt(input);
      return {
        aiResponse: output!.aiResponse,
        examFinished: false,
      };
    }
    case 'evaluate_answer': {
      if (!input.userAnswer) {
        throw new Error('User answer is required for "evaluate_answer" command.');
      }
      const { output } = await evaluateAnswerPrompt(input);
      return {
        aiResponse: output!.aiResponse,
        score: output!.score,
        explanation: output!.explanation,
        examFinished: false,
      };
    }
    case 'generate_report': {
      const { output } = await generateReportPrompt(input);
      return {
        aiResponse: output!.aiResponse,
        topicScores: output!.topicScores,
        examFinished: true,
      };
    }
    default:
      throw new Error(`Unknown command: ${input.command}`);
  }
}

const examSimulatorFlow = ai.defineFlow(
  {
    name: 'examSimulatorFlow',
    inputSchema: ExamSimulatorInputSchema,
    outputSchema: ExamSimulatorOutputSchema,
  },
  async (input) => {
    return examSimulator(input);
  }
);
