'use server';
/**
 * @fileOverview A flow for generating structured summaries from text or PDFs.
 *
 * - smartSummarizer - A function that generates a structured summary.
 * - SmartSummarizerInput - The input type for the smartSummarizer function.
 * - SmartSummarizerOutput - The return type for the smartSummarizer function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema for the smart summarizer.
const SmartSummarizerInputSchema = z.object({
  textInput: z.string().optional().describe('The text content to summarize.'),
  pdfDataUri:
    z.string()
      .optional()
      .describe(
        "A PDF document, as a data URI that must include a MIME type (application/pdf) and use Base64 encoding. Expected format: 'data:application/pdf;base64,<encoded_data>'."
      ),
  detailLevel:
    z.enum(['brief', 'medium', 'complete'])
      .default('medium')
      .describe('The desired level of detail for the summary.'),
});
export type SmartSummarizerInput = z.infer<typeof SmartSummarizerInputSchema>;

// Output Schema for the smart summarizer.
const SmartSummarizerOutputSchema = z.object({
  summary: z.string().describe('The structured summary of the input content.'),
});
export type SmartSummarizerOutput = z.infer<typeof SmartSummarizerOutputSchema>;

/**
 * Generates a structured summary from provided text or a PDF document,
 * with an adjustable level of detail.
 * @param input - The input containing text or PDF data and detail level.
 * @returns A structured summary.
 */
export async function smartSummarizer(
  input: SmartSummarizerInput
): Promise<SmartSummarizerOutput> {
  // Call the Genkit flow to perform the summarization.
  return smartSummarizerFlow(input);
}

// Define the Genkit prompt for summarization.
const smartSummarizerPrompt = ai.definePrompt({
  name: 'smartSummarizerPrompt',
  input: { schema: SmartSummarizerInputSchema },
  output: { schema: SmartSummarizerOutputSchema }, // This will guide the model to output JSON.
  config: {
    model: 'googleai/gemini-1.5-flash', // Use Gemini 1.5 Flash as requested for long PDFs and general summarization.
  },
  prompt: `You are an expert summarization AI. Your task is to summarize the provided content, structuring the output with H1, H2, and H3 titles using Markdown.

The summary should adhere to the following detail level:
{{#if (eq detailLevel "brief")}}
  - Provide a concise summary, covering only the main points. Keep it to 1-2 paragraphs.
{{else if (eq detailLevel "medium")}}
  - Provide a balanced summary, covering key concepts and important details. Use a few sections with H2/H3 titles.
{{else if (eq detailLevel "complete")}}
  - Provide a comprehensive summary, including all significant information and supporting details. Structure it extensively with H1, H2, and H3 titles for clear organization.
{{/if}}

Generate the summary in Italian.

Content to summarize:
{{#if textInput}}
  {{{textInput}}}
{{else if pdfDataUri}}
  {{media url=pdfDataUri}}
{{/if}}

Please ensure the output is a JSON object with a single 'summary' field, like so:
{"summary": "Your structured summary here..."}
`,
});

// Define the Genkit flow for smart summarization.
const smartSummarizerFlow = ai.defineFlow(
  {
    name: 'smartSummarizerFlow',
    inputSchema: SmartSummarizerInputSchema,
    outputSchema: SmartSummarizerOutputSchema,
  },
  async (input) => {
    // Validate input: either textInput or pdfDataUri must be present.
    if (!input.textInput && !input.pdfDataUri) {
      throw new Error('Either textInput or pdfDataUri must be provided for summarization.');
    }

    // Call the defined prompt with the flow's input.
    // The prompt itself handles the conditional inclusion of text or media.
    const { output } = await smartSummarizerPrompt(input);

    if (!output || !output.summary) {
      throw new Error('Failed to generate summary from AI.');
    }

    return output;
  }
);
