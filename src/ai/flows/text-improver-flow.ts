'use server';
/**
 * @fileOverview AI-powered text improver flow for grammar correction and text enhancement.
 *
 * - improveText - Function to correct grammar and improve text quality.
 * - ImproveTextInput - Input type for the improveText function.
 * - ImproveTextOutput - Return type for the improveText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveTextInputSchema = z.object({
  text: z.string().describe('The text to be improved.'),
});
export type ImproveTextInput = z.infer<typeof ImproveTextInputSchema>;

const ImproveTextOutputSchema = z.object({
  improvedText: z.string().describe('The grammar-corrected and improved text.'),
});
export type ImproveTextOutput = z.infer<typeof ImproveTextOutputSchema>;

export async function improveText(input: ImproveTextInput): Promise<ImproveTextOutput> {
  return improveTextFlow(input);
}

const improveTextPrompt = ai.definePrompt({
  name: 'improveTextPrompt',
  input: {schema: ImproveTextInputSchema},
  output: {schema: ImproveTextOutputSchema},
  prompt: `Correct the grammar and improve the following text:\n\n{{{text}}}`, // Added handlebars syntax here
});

const improveTextFlow = ai.defineFlow(
  {
    name: 'improveTextFlow',
    inputSchema: ImproveTextInputSchema,
    outputSchema: ImproveTextOutputSchema,
  },
  async input => {
    const {output} = await improveTextPrompt(input);
    return output!;
  }
);
