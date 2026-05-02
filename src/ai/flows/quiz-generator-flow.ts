'use server';
/**
 * @fileOverview Flow to generate interactive quizzes from study material.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuizGeneratorInputSchema = z.object({
  material: z.string().describe('The study material to generate questions from.'),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium'),
  numQuestions: z.number().min(1).max(10).default(5),
});
export type QuizGeneratorInput = z.infer<typeof QuizGeneratorInputSchema>;

const QuestionSchema = z.object({
  question: z.string(),
  options: z.array(z.string()).length(4),
  correctIndex: z.number().min(0).max(3),
  explanation: z.string(),
});

const QuizGeneratorOutputSchema = z.object({
  quizTitle: z.string(),
  questions: z.array(QuestionSchema),
});
export type QuizGeneratorOutput = z.infer<typeof QuizGeneratorOutputSchema>;

const prompt = ai.definePrompt({
  name: 'quizGeneratorPrompt',
  input: { schema: QuizGeneratorInputSchema },
  output: { schema: QuizGeneratorOutputSchema },
  prompt: `Generate a multiple-choice quiz based on the following study material.
Difficulty: {{{difficulty}}}
Number of questions: {{{numQuestions}}}

Material:
{{{material}}}

Ensure each question has 4 options and a clear explanation for the correct answer.`,
});

export async function generateQuiz(input: QuizGeneratorInput): Promise<QuizGeneratorOutput> {
  const { output } = await prompt(input);
  return output!;
}