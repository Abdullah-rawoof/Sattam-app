'use server';

/**
 * @fileOverview An AI agent that demystifies legal documents.
 *
 * - demystifyDocument - A function that explains a legal document from an image.
 * - DemystifyDocumentInput - The input type for the demystifyDocument function.
 * - DemystifyDocumentOutput - The return type for the demystifyDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DemystifyDocumentInputSchema = z.object({
  photoDataUri: z.string().describe(
      "A photo of a legal document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
   userRequest: z.string().describe('The user\'s specific question or request about the document.'),
});
export type DemystifyDocumentInput = z.infer<typeof DemystifyDocumentInputSchema>;

const DemystifyDocumentOutputSchema = z.object({
  explanation: z.string().describe('A simplified explanation of the document\'s content, addressing the user\'s request. The response should be for educational purposes only and include a disclaimer to consult a qualified advocate for official legal advice.'),
});
export type DemystifyDocumentOutput = z.infer<typeof DemystifyDocumentOutputSchema>;

export async function demystifyDocument(input: DemystifyDocumentInput): Promise<DemystifyDocumentOutput> {
  return demystifyDocumentFlow(input);
}

const demystifyDocumentPrompt = ai.definePrompt({
  name: 'demystifyDocumentPrompt',
  input: {schema: DemystifyDocumentInputSchema},
  output: {schema: DemystifyDocumentOutputSchema},
  prompt: `You are an AI assistant skilled at explaining complex legal documents in simple terms.

  The user has uploaded an image of a document and has this request: {{{userRequest}}}
  
  Photo of the document: {{media url=photoDataUri}}

  Analyze the document in the image and provide a clear, simplified explanation of its contents. Focus on the parts relevant to the user's request. Explain what the document is, what the key clauses mean, and what the implications are for the user.

  The response must be for educational purposes only and must include a disclaimer to consult a qualified advocate for official legal advice.
  `,
});

const demystifyDocumentFlow = ai.defineFlow({
    name: 'demystifyDocumentFlow',
    inputSchema: DemystifyDocumentInputSchema,
    outputSchema: DemystifyDocumentOutputSchema,
  },
  async input => {
    const {output} = await demystifyDocumentPrompt(input);
    return output!;
  }
);
