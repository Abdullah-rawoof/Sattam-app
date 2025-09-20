'use server';

/**
 * @fileOverview An AI agent that can explain legal topics or generate legal guides.
 *
 * - legalAiAssistant - A function that provides a simplified explanation of a legal topic or a step-by-step guide.
 * - LegalAIAssistantInput - The input type for the legalAiAssistant function.
 * - LegalAIAssistantOutput - The return type for the legalAiAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LegalAIAssistantInputSchema = z.object({
  request: z.string().describe('The user\'s request, which could be a topic to explain or a situation to generate a guide for.'),
});
export type LegalAIAssistantInput = z.infer<typeof LegalAIAssistantInputSchema>;

const LegalAIAssistantOutputSchema = z.object({
  response: z.string().describe('A simplified explanation of the legal topic or a step-by-step guide. The response should be for educational purposes only and include a disclaimer to consult a qualified advocate for official legal advice.'),
});
export type LegalAIAssistantOutput = z.infer<typeof LegalAIAssistantOutputSchema>;

export async function legalAiAssistant(input: LegalAIAssistantInput): Promise<LegalAIAssistantOutput> {
  return legalAiAssistantFlow(input);
}

const legalAiAssistantPrompt = ai.definePrompt({
  name: 'legalAiAssistantPrompt',
  input: {schema: LegalAIAssistantInputSchema},
  output: {schema: LegalAIAssistantOutputSchema},
  prompt: `You are a helpful AI assistant for Indian law. You can either explain a legal topic or generate a step-by-step guide for a legal situation.

  The user's request is: {{{request}}}

  Analyze the user's request.
  - If the user is asking for an explanation of a topic, provide a simplified explanation.
  - If the user is asking for a guide for a situation, provide a practical, step-by-step guide.

  The response must be for educational purposes only and must include a disclaimer to consult a qualified advocate for official legal advice.
  `,
});

const legalAiAssistantFlow = ai.defineFlow({
    name: 'legalAiAssistantFlow',
    inputSchema: LegalAIAssistantInputSchema,
    outputSchema: LegalAIAssistantOutputSchema,
  },
  async input => {
    const {output} = await legalAiAssistantPrompt(input);
    return output!;
  }
);
