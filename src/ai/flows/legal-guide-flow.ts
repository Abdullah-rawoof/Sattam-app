'use server';

/**
 * @fileOverview An AI agent that generates legal guides.
 *
 * - legalGuide - A function that generates a step-by-step guide for a legal situation.
 * - LegalGuideInput - The input type for the legalGuide function.
 * - LegalGuideOutput - The return type for the legalGuide function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LegalGuideInputSchema = z.object({
  situation: z.string().describe('The common legal situation to generate a guide for.'),
});
export type LegalGuideInput = z.infer<typeof LegalGuideInputSchema>;

const LegalGuideOutputSchema = z.object({
  guide: z.string().describe('A step-by-step guide for the legal situation. The guide should be for educational purposes only and include a disclaimer to consult a qualified advocate for official legal advice.'),
});
export type LegalGuideOutput = z.infer<typeof LegalGuideOutputSchema>;

export async function legalGuide(input: LegalGuideInput): Promise<LegalGuideOutput> {
  return legalGuideFlow(input);
}

const legalGuidePrompt = ai.definePrompt({
  name: 'legalGuidePrompt',
  input: {schema: LegalGuideInputSchema},
  output: {schema: LegalGuideOutputSchema},
  prompt: `You are a helpful AI assistant that generates practical, step-by-step guides for common Indian legal situations.

  The user wants a guide for the following situation: {{{situation}}}

  Provide a step-by-step guide. The guide must be for educational purposes only and must include a disclaimer to consult a qualified advocate for official legal advice.
  `,
});

const legalGuideFlow = ai.defineFlow({
    name: 'legalGuideFlow',
    inputSchema: LegalGuideInputSchema,
    outputSchema: LegalGuideOutputSchema,
  },
  async input => {
    const {output} = await legalGuidePrompt(input);
    return output!;
  }
);
