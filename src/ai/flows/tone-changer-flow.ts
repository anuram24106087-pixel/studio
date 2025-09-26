'use server';

/**
 * @fileOverview An AI agent to change the tone of a given text.
 *
 * - changeTone - A function that changes the tone of the input text based on instructions.
 * - ChangeToneInput - The input type for the changeTone function.
 * - ChangeToneOutput - The return type for the changeTone function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChangeToneInputSchema = z.object({
  text: z.string().describe('The text to change the tone of.'),
  instruction: z.string().describe('Instructions on how to change the tone.'),
});
export type ChangeToneInput = z.infer<typeof ChangeToneInputSchema>;

const ChangeToneOutputSchema = z.object({
  transformedText: z.string().describe('The text with the changed tone.'),
});
export type ChangeToneOutput = z.infer<typeof ChangeToneOutputSchema>;

export async function changeTone(input: ChangeToneInput): Promise<ChangeToneOutput> {
  return changeToneFlow(input);
}

const prompt = ai.definePrompt({
  name: 'changeTonePrompt',
  input: {schema: ChangeToneInputSchema},
  output: {schema: ChangeToneOutputSchema},
  prompt: `You are a text transformation expert. Transform the given text according to the following instruction:

Instruction: {{{instruction}}}

Text: {{{text}}}

Transformed Text:`,
});

const changeToneFlow = ai.defineFlow(
  {
    name: 'changeToneFlow',
    inputSchema: ChangeToneInputSchema,
    outputSchema: ChangeToneOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      transformedText: output!.transformedText,
    };
  }
);
