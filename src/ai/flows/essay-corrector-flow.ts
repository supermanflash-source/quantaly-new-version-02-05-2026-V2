'use server';
/**
 * @fileOverview An AI essay corrector that provides grammar, style, and coherence corrections
 * along with detailed explanations, suggestions for improvement, and a final grade.
 *
 * - correctEssay - A function that handles the essay correction process.
 * - EssayCorrectorInput - The input type for the correctEssay function.
 * - EssayCorrectorOutput - The return type for the correctEssay function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const EssayCorrectorInputSchema = z.object({
  essayText: z.string().describe('The student essay text to be corrected.'),
});
export type EssayCorrectorInput = z.infer<typeof EssayCorrectorInputSchema>;

const EssayCorrectorOutputSchema = z.object({
  correctedEssay: z.string().describe('The full essay with all corrections applied.'),
  feedbackSections: z.array(
    z.object({
      sectionTitle: z
        .enum(['Grammar', 'Spelling', 'Punctuation', 'Style', 'Coherence', 'Argumentation', 'Vocabulary', 'Other'])
        .describe('The category of feedback, e.g., Grammar, Style, Coherence.'),
      feedbackItems: z.array(
        z.object({
          originalSnippet: z.string().describe('The problematic snippet from the original text.'),
          suggestedCorrection: z.string().describe('The suggested correction or improvement.'),
          explanation: z.string().describe('A detailed explanation for the correction or suggestion.'),
        })
      ).describe('A list of specific feedback items for this section.'),
    })
  ).describe('Categorized feedback on grammar, style, coherence, etc.'),
  overallFeedback: z.string().describe('A detailed overall comment on the essay.'),
  grade: z.number().min(1).max(10).describe('A final grade for the essay on a scale of 1 to 10.'),
});
export type EssayCorrectorOutput = z.infer<typeof EssayCorrectorOutputSchema>;

export async function correctEssay(input: EssayCorrectorInput): Promise<EssayCorrectorOutput> {
  return essayCorrectorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'essayCorrectorPrompt',
  input: { schema: EssayCorrectorInputSchema },
  output: { schema: EssayCorrectorOutputSchema },
  prompt: `You are an expert academic editor and writing coach specializing in student essays.
Your task is to thoroughly analyze the provided essay for grammar, spelling, punctuation, style, coherence, argumentation, and vocabulary.

Provide a corrected version of the essay and a detailed breakdown of your feedback.
For each feedback item, include the original problematic snippet, your suggested correction, and a clear explanation of why the change was made or why the suggestion is beneficial.
Categorize your feedback into sections like 'Grammar', 'Style', 'Coherence', etc.
Finally, give an overall comment and a numerical grade from 1 to 10 for the essay.

Essay to correct:
"""
{{{essayText}}}
"""

Focus on constructive criticism and detailed explanations to help the student understand and learn. Ensure the output is a valid JSON object matching the specified schema.`,
});

const essayCorrectorFlow = ai.defineFlow(
  {
    name: 'essayCorrectorFlow',
    inputSchema: EssayCorrectorInputSchema,
    outputSchema: EssayCorrectorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate essay corrections.');
    }
    return output;
  }
);
