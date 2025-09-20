'use server';

/**
 * @fileOverview An AI agent that explains legal topics.
 *
 * - lawExplainer - A function that provides a simplified explanation of a legal topic.
 * - LawExplainerInput - The input type for the lawExplainer function.
 * - LawExplainerOutput - The return type for the lawExplainer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LawExplainerInputSchema = z.object({
  topic: z.string().describe('The legal topic to explain.'),
});
export type LawExplainerInput = z.infer<typeof LawExplainerInputSchema>;

const LawExplainerOutputSchema = z.object({
  explanation: z.string().describe('A simplified explanation of the legal topic. The explanation should be for educational purposes only and include a disclaimer to consult a qualified advocate for official legal advice.'),
});
export type LawExplainerOutput = z.infer<typeof LawExplainerOutputSchema>;

export async function lawExplainer(input: LawExplainerInput): Promise<LawExplainerOutput> {
  return lawExplainerFlow(input);
}

const lawExplainerPrompt = ai.definePrompt({
  name: 'lawExplainerPrompt',
  input: {schema: LawExplainerInputSchema},
  output: {schema: LawExplainerOutputSchema},
  prompt: `You are a helpful AI assistant that provides simplified explanations of Indian legal topics.

  The user wants to understand the following topic: {{{topic}}}

  Provide a simplified explanation. The answer must be for educational purposes only and must include a disclaimer to consult a qualified advocate for official legal advice.
  `,
});

const lawExplainerFlow = ai.defineFlow({
    name: 'lawExplainerFlow',
    inputSchema: LawExplainerInputSchema,
    outputSchema: LawExplainerOutputSchema,
  },
  async input => {
    const {output} = await lawExplainerPrompt(input);
    return output!;
  }
);
