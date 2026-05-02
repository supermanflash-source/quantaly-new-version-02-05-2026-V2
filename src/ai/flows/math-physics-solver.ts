'use server';
/**
 * @fileOverview A math and physics problem solver AI agent.
 *
 * - mathPhysicsSolver - A function that solves math and physics problems step-by-step.
 * - MathPhysicsSolverInput - The input type for the mathPhysicsSolver function.
 * - MathPhysicsSolverOutput - The return type for the mathPhysicsSolver function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MathPhysicsSolverInputSchema = z.object({
  problemText: z.string().describe('The math or physics problem description.'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "An optional photo of the problem, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type MathPhysicsSolverInput = z.infer<typeof MathPhysicsSolverInputSchema>;

const MathPhysicsSolverOutputSchema = z.object({
  solutionSteps: z.array(
    z.object({
      stepNumber: z.number().describe('The number of the solution step.'),
      description: z.string().describe('A detailed explanation of the step.'),
      formula: z.string().describe('The mathematical formula or expression for this step, formatted for KaTeX rendering using `$$...$$` for display equations.'),
    })
  ).describe('A list of detailed, step-by-step solutions for the problem.'),
  finalAnswer: z.string().optional().describe('The final answer to the problem, if applicable.'),
});
export type MathPhysicsSolverOutput = z.infer<typeof MathPhysicsSolverOutputSchema>;

export async function mathPhysicsSolver(input: MathPhysicsSolverInput): Promise<MathPhysicsSolverOutput> {
  return mathPhysicsSolverFlow(input);
}

const problemSolverPrompt = ai.definePrompt({
  name: 'problemSolverPrompt',
  input: { schema: MathPhysicsSolverInputSchema },
  output: { schema: MathPhysicsSolverOutputSchema },
  prompt: `You are an expert math and physics problem solver. Your goal is to provide a detailed, step-by-step solution to the user's problem.
For each step, provide a clear description and the corresponding mathematical formula or expression. All formulas must be formatted for KaTeX rendering, using \`$$\\text{Your formula here}$$\` for display equations.

Here is the problem:
Problem Description: {{{problemText}}}

{{#if photoDataUri}}
Photo of the problem: {{media url=photoDataUri}}
{{/if}}

Please break down the solution into logical, numbered steps, explaining each part thoroughly. Ensure all mathematical expressions are correctly formatted for KaTeX.
Provide a final answer at the end, if applicable.`,
});

const mathPhysicsSolverFlow = ai.defineFlow(
  {
    name: 'mathPhysicsSolverFlow',
    inputSchema: MathPhysicsSolverInputSchema,
    outputSchema: MathPhysicsSolverOutputSchema,
  },
  async (input) => {
    const { output } = await problemSolverPrompt(input);
    if (!output) {
      throw new Error('No output received from the problem solver AI.');
    }
    return output;
  }
);
