'use server';

/**
 * @fileOverview A form filling assistant AI agent.
 *
 * - formFillingAssistant - A function that guides users through filling out legal forms.
 * - FormFillingAssistantInput - The input type for the formFillingAssistant function.
 * - FormFillingAssistantOutput - The return type for the formFillingAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FormFillingAssistantInputSchema = z.object({
  formName: z.string().describe('The name of the legal form to fill out.'),
  userInput: z.string().describe('The user input or question about the form.'),
});
export type FormFillingAssistantInput = z.infer<typeof FormFillingAssistantInputSchema>;

const FormFillingAssistantOutputSchema = z.object({
  stepByStepGuide: z.array(z.string()).describe('A step-by-step guide for filling out the form, incorporating official advice. Each string is a paragraph.'),
});
export type FormFillingAssistantOutput = z.infer<typeof FormFillingAssistantOutputSchema>;

export async function formFillingAssistant(input: FormFillingAssistantInput): Promise<FormFillingAssistantOutput> {
  return formFillingAssistantFlow(input);
}

const getOfficialAdvice = ai.defineTool({
  name: 'getOfficialAdvice',
  description: 'Retrieves official advice for filling out a specific legal form.',
  inputSchema: z.object({
    formName: z.string().describe('The name of the legal form.'),
  }),
  outputSchema: z.string().describe('The official advice for filling out the form.'),
},
async (input) => {
  // Placeholder implementation:  Return some canned advice, or integrate with an external API here.
  // This is where you would fetch the official advice for the given form name.
  return `Official advice for ${input.formName}: Please fill out all fields accurately and completely.  Consult the instructions on the official government website.`
});

const formFillingAssistantPrompt = ai.definePrompt({
  name: 'formFillingAssistantPrompt',
  input: {schema: FormFillingAssistantInputSchema},
  output: {schema: FormFillingAssistantOutputSchema},
  tools: [getOfficialAdvice],
  prompt: `You are a helpful AI assistant that guides users through filling out legal forms.

  The user is asking for help with the following form: {{{formName}}}.
  The user's specific question/input is: {{{userInput}}}

  Use the getOfficialAdvice tool to get official advice for filling out the form.

  Based on the user's input and the official advice, provide a clear, step-by-step guide to help the user fill out the form accurately.  Incorporate the official advice directly into the guide. Break down the response into paragraphs.
  `,
});

const formFillingAssistantFlow = ai.defineFlow({
    name: 'formFillingAssistantFlow',
    inputSchema: FormFillingAssistantInputSchema,
    outputSchema: FormFillingAssistantOutputSchema,
  },
  async input => {
    const {output} = await formFillingAssistantPrompt(input);
    return output!;
  }
);
