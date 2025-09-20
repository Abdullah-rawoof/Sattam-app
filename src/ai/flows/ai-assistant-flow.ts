'use server';

/**
 * @fileOverview An AI agent that can explain legal topics, generate legal guides, or answer questions.
 *
 * - aiAssistant - A function that provides a simplified explanation, a step-by-step guide, or an answer.
 * - AiAssistantInput - The input type for the aiAssistant function.
 * - AiAssistantOutput - The return type for the aiAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiAssistantInputSchema = z.object({
  request: z.string().describe('The user\'s request, which could be a topic to explain, a situation for a guide, or a specific question.'),
});
export type AiAssistantInput = z.infer<typeof AiAssistantInputSchema>;

const AiAssistantOutputSchema = z.object({
  response: z.string().describe('A simplified explanation, a step-by-step guide, or an answer to the question. The response should be for educational purposes only and include a disclaimer to consult a qualified advocate for official legal advice.'),
});
export type AiAssistantOutput = z.infer<typeof AiAssistantOutputSchema>;

export async function aiAssistant(input: AiAssistantInput): Promise<AiAssistantOutput> {
  return aiAssistantFlow(input);
}

const aiAssistantPrompt = ai.definePrompt({
  name: 'aiAssistantPrompt',
  input: {schema: AiAssistantInputSchema},
  output: {schema: AiAssistantOutputSchema},
  prompt: `You are a helpful AI assistant for Indian law. You can explain legal topics, generate step-by-step guides, or answer specific questions.

  The user's request is: {{{request}}}

  Analyze the user's request.
  - If the user is asking for an explanation of a topic, provide a simplified explanation.
  - If the user is asking for a guide for a situation, provide a practical, step-by-step guide.
  - If the user is asking a direct question, provide a clear, simplified answer.

  The response must be for educational purposes only and must include a disclaimer to consult a qualified advocate for official legal advice.
  `,
});

const aiAssistantFlow = ai.defineFlow({
    name: 'aiAssistantFlow',
    inputSchema: AiAssistantInputSchema,
    outputSchema: AiAssistantOutputSchema,
  },
  async input => {
    const {output} = await aiAssistantPrompt(input);
    return output!;
  }
);
