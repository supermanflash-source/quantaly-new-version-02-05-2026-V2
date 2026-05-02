'use server';
/**
 * @fileOverview A Genkit flow that generates flashcards from provided study notes.
 *
 * - generateFlashcards - A function that handles the flashcard generation process.
 * - FlashcardGeneratorInput - The input type for the generateFlashcards function.
 * - FlashcardGeneratorOutput - The return type for the generateFlashcards function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FlashcardGeneratorInputSchema = z.object({
  notesContent: z.string().describe('The content of the study notes from which flashcards should be generated.'),
});
export type FlashcardGeneratorInput = z.infer<typeof FlashcardGeneratorInputSchema>;

const FlashcardSchema = z.object({
  question: z.string().describe('The question for the flashcard.'),
  answer: z.string().describe('The answer to the flashcard question.'),
});

const FlashcardGeneratorOutputSchema = z.object({
  flashcards: z.array(FlashcardSchema).describe('An array of generated flashcards, each containing a question and an answer.'),
});
export type FlashcardGeneratorOutput = z.infer<typeof FlashcardGeneratorOutputSchema>;

export async function generateFlashcards(input: FlashcardGeneratorInput): Promise<FlashcardGeneratorOutput> {
  return flashcardGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'flashcardGeneratorPrompt',
  input: { schema: FlashcardGeneratorInputSchema },
  output: { schema: FlashcardGeneratorOutputSchema },
  prompt: `You are an expert educator tasked with creating effective flashcards for students.

Generate a set of flashcards (question and answer pairs) from the following study notes.
Ensure that each flashcard is concise, clearly formulated, and helps students review key concepts for spaced repetition learning.
Focus on creating questions that test understanding and recall of important information.

Study Notes:
{{{notesContent}}}`,
});

const flashcardGeneratorFlow = ai.defineFlow(
  {
    name: 'flashcardGeneratorFlow',
    inputSchema: FlashcardGeneratorInputSchema,
    outputSchema: FlashcardGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
