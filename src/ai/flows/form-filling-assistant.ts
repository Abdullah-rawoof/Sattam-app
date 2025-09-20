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
   photoDataUri: z.string().optional().describe(
      "An optional photo of the form, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type FormFillingAssistantInput = z.infer<typeof FormFillingAssistantInputSchema>;

const FormFillingAssistantOutputSchema = z.object({
  guide: z.array(z.object({
    step: z.string().describe('The name of the section or field.'),
    why: z.string().describe('Explanation of why this information is required.'),
    what: z.string().describe('Instructions on what to fill in.'),
  })).describe('A step-by-step guide for filling out the form.'),
  submission: z.object({
    online: z.string().describe('Instructions on how to submit the form online.'),
    offline: z.string().describe('Instructions on how to submit the form offline.'),
  }).describe('Form submission instructions.'),
});
export type FormFillingAssistantOutput = z.infer<typeof FormFillingAssistantOutputSchema>;

export async function formFillingAssistant(input: FormFillingAssistantInput): Promise<FormFillingAssistantOutput> {
  return formFillingAssistantFlow(input);
}

const formFillingAssistantPrompt = ai.definePrompt({
  name: 'formFillingAssistantPrompt',
  input: {schema: FormFillingAssistantInputSchema},
  output: {schema: FormFillingAssistantOutputSchema},
  prompt: `You are a helpful AI assistant that provides detailed, step-by-step guidance for filling out Indian legal forms.

  The user is asking for help with the form: {{{formName}}}.
  The user's specific question is: {{{userInput}}}

  {{#if photoDataUri}}
  The user has provided an image of the form. Use it as the primary reference.
  Photo: {{media url=photoDataUri}}
  {{/if}}


  Generate a comprehensive guide with the following structure:
  1. A 'guide' array with step-by-step instructions for each part of the form. Each step should include:
     - 'step': The name of the form section or field (e.g., "Personal Details", "PAN Number").
     - 'why': An explanation of why this information is needed.
     - 'what': Clear instructions on what data to enter.
  2. A 'submission' object containing:
     - 'online': Instructions for submitting the form electronically, if applicable.
     - 'offline': Instructions for physical submission, including where to go and what documents to carry.

  Address the user's specific question ("{{{userInput}}}") within the relevant steps.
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
