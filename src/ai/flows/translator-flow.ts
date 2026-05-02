'use server';
/**
 * @fileOverview AI Translator flow for educational purposes.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TranslatorInputSchema = z.object({
  text: z.string().describe('The text to translate.'),
  targetLanguage: z.string().describe('The target language (e.g., Italian, English, Spanish).'),
  context: z.string().optional().describe('Context for more accurate translation (e.g., academic, technical).'),
});
export type TranslatorInput = z.infer<typeof TranslatorInputSchema>;

const TranslatorOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
  explanation: z.string().describe('Grammar or vocabulary notes about the translation.'),
});
export type TranslatorOutput = z.infer<typeof TranslatorOutputSchema>;

const prompt = ai.definePrompt({
  name: 'translatorPrompt',
  input: { schema: TranslatorInputSchema },
  output: { schema: TranslatorOutputSchema },
  prompt: `You are an expert translator specializing in academic and educational contexts.
Translate the following text into {{{targetLanguage}}}.
{{#if context}}Context: {{{context}}}{{/if}}

Text:
"""
{{{text}}}
"""

Provide the translation and a brief explanation of any complex grammatical structures or interesting vocabulary used.`,
});

export async function translateText(input: TranslatorInput): Promise<TranslatorOutput> {
  const { output } = await prompt(input);
  return output!;
}