'use server';

/**
 * @fileOverview An interactive Q&A AI agent.
 *
 * - interactiveQa - A function that answers user questions.
 * - InteractiveQaInput - The input type for the interactiveQa function.
 * - InteractiveQaOutput - The return type for the interactiveQa function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InteractiveQaInputSchema = z.object({
  question: z.string().describe('The user question about tax or rent law.'),
});
export type InteractiveQaInput = z.infer<typeof InteractiveQaInputSchema>;

const InteractiveQaOutputSchema = z.object({
  answer: z.string().describe('A simplified answer to the user\'s question. The answer should be for educational purposes only and include a disclaimer to consult a qualified advocate for official legal advice.'),
});
export type InteractiveQaOutput = z.infer<typeof InteractiveQaOutputSchema>;

export async function interactiveQa(input: InteractiveQaInput): Promise<InteractiveQaOutput> {
  return interactiveQaFlow(input);
}

const interactiveQaPrompt = ai.definePrompt({
  name: 'interactiveQaPrompt',
  input: {schema: InteractiveQaInputSchema},
  output: {schema: InteractiveQaOutputSchema},
  prompt: `You are a helpful AI assistant that provides simplified answers to questions about Indian tax and rent law.

  The user's question is: {{{question}}}

  Provide a simplified answer. The answer must be for educational purposes only and must include a disclaimer to consult a qualified advocate for official legal advice.
  `,
});

const interactiveQaFlow = ai.defineFlow({
    name: 'interactiveQaFlow',
    inputSchema: InteractiveQaInputSchema,
    outputSchema: InteractiveQaOutputSchema,
  },
  async input => {
    const {output} = await interactiveQaPrompt(input);
    return output!;
  }
);
