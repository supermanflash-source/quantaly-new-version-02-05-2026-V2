'use server';
/**
 * @fileOverview A Genkit flow that explains difficult concepts using personalized analogies based on user interests.
 *
 * - personalizedAnalogies - A function that handles the concept explanation process with personalized analogies.
 * - PersonalizedAnalogiesInput - The input type for the personalizedAnalogies function.
 * - PersonalizedAnalogiesOutput - The return type for the personalizedAnalogies function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PersonalizedAnalogiesInputSchema = z.object({
  concept: z.string().describe('The difficult concept that needs to be explained.'),
  interests: z.array(z.string()).describe('A list of the user\'s personal interests, which should be used to create analogies. Example: ["sports", "gaming", "music"]').min(1, 'At least one interest is required.'),
});
export type PersonalizedAnalogiesInput = z.infer<typeof PersonalizedAnalogiesInputSchema>;

const PersonalizedAnalogiesOutputSchema = z.object({
  explanation: z.string().describe('The explanation of the concept, using analogies tailored to the user\'s interests.'),
});
export type PersonalizedAnalogiesOutput = z.infer<typeof PersonalizedAnalogiesOutputSchema>;

export async function personalizedAnalogies(input: PersonalizedAnalogiesInput): Promise<PersonalizedAnalogiesOutput> {
  return personalizedAnalogiesFlow(input);
}

const explainConceptWithAnalogiesPrompt = ai.definePrompt({
  name: 'explainConceptWithAnalogiesPrompt',
  input: { schema: PersonalizedAnalogiesInputSchema },
  output: { schema: PersonalizedAnalogiesOutputSchema },
  prompt: `You are an expert educator who excels at explaining complex concepts in a simple and relatable way.
Your goal is to make learning engaging and easy to understand by using analogies based on the student's personal interests.

Here is the concept the student wants to understand: {{{concept}}}
Here are the student's personal interests: {{{interests}}}

Please explain the concept of "{{{concept}}}" using analogies that relate directly to the student's listed interests.
Ensure the explanation is clear, concise, and effectively leverages their interests to build understanding.`,
});

const personalizedAnalogiesFlow = ai.defineFlow(
  {
    name: 'personalizedAnalogiesFlow',
    inputSchema: PersonalizedAnalogiesInputSchema,
    outputSchema: PersonalizedAnalogiesOutputSchema,
  },
  async (input) => {
    const { output } = await explainConceptWithAnalogiesPrompt(input);
    if (!output) {
      throw new Error('Failed to generate personalized analogy explanation.');
    }
    return output;
  }
);
