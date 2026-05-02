'use server';
/**
 * @fileOverview An AI tutor flow that engages in conversational learning.
 *
 * - aiTutorConversation - A function that handles the AI tutor conversation process.
 * - AITutorConversationInput - The input type for the aiTutorConversation function.
 * - AITutorConversationOutput - The return type for the aiTutorConversation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

/**
 * Schema for a single chat message in the conversation history.
 */
const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']).describe('The role of the message sender (user or model).'),
  content: z.string().describe('The content of the chat message.'),
});

/**
 * Input schema for the AI tutor conversation flow.
 */
const AITutorConversationInputSchema = z.object({
  chatHistory: z.array(ChatMessageSchema).describe('The last 20 messages of the conversation, ordered from oldest to newest.'),
  currentMessage: z.string().describe('The current message from the user.'),
  subject: z.string().optional().describe('The current subject or topic of discussion.'),
});
export type AITutorConversationInput = z.infer<typeof AITutorConversationInputSchema>;

/**
 * Output schema for the AI tutor conversation flow.
 */
const AITutorConversationOutputSchema = z.object({
  responseMessage: z.string().describe('The AI tutor\'s response.'),
});
export type AITutorConversationOutput = z.infer<typeof AITutorConversationOutputSchema>;

/**
 * Defines the prompt for the AI tutor conversation.
 * The system prompt guides the AI to be a patient, encouraging tutor.
 * It incorporates conversation history and an optional subject.
 */
const aiTutorConversationPrompt = ai.definePrompt({
  name: 'aiTutorConversationPrompt',
  input: { schema: AITutorConversationInputSchema },
  output: { schema: AITutorConversationOutputSchema },
  prompt: `Sei un tutor paziente e incoraggiante per studenti italiani. Non dare mai la risposta completa subito — prima fai domande per capire dove lo studente è bloccato.\n\n{{#if subject}}
Stiamo discutendo di: {{{subject}}}\n{{/if}}
\n{{#each chatHistory}}
{{{this.role}}}: {{{this.content}}}\n{{/each}}
\nuser: {{{currentMessage}}}\nmodel:`,
});

/**
 * Defines the Genkit flow for the AI tutor conversation.
 * It takes the chat history, current user message, and an optional subject as input,
 * and returns the AI tutor's response.
 */
const aiTutorConversationFlow = ai.defineFlow(
  {
    name: 'aiTutorConversationFlow',
    inputSchema: AITutorConversationInputSchema,
    outputSchema: AITutorConversationOutputSchema,
  },
  async (input) => {
    // Call the prompt with the provided input to get the AI's response.
    const { output } = await aiTutorConversationPrompt(input);

    // Return the AI's response message.
    return output!;
  },
);

/**
 * Wrapper function to execute the AI tutor conversation flow.
 * @param input The input for the AI tutor conversation, including chat history, current message, and optional subject.
 * @returns A promise that resolves to the AI tutor's response message.
 */
export async function aiTutorConversation(
  input: AITutorConversationInput,
): Promise<AITutorConversationOutput> {
  return aiTutorConversationFlow(input);
}
