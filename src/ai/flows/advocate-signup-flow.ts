'use server';

/**
 * @fileOverview An AI agent for handling advocate signup and license verification.
 *
 * - advocateSignup - A function that handles the advocate signup process.
 * - AdvocateSignupInput - The input type for the advocateSignup function.
 * - AdvocateSignupOutput - The return type for the advocateSignup function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdvocateSignupInputSchema = z.object({
  email: z.string().email().describe('The email address of the advocate.'),
  password: z.string().min(8).describe('The password for the account.'),
  barCouncilLicense: z.string().describe('The Bar Council License number of the advocate.'),
});
export type AdvocateSignupInput = z.infer<typeof AdvocateSignupInputSchema>;

const AdvocateSignupOutputSchema = z.object({
  success: z.boolean().describe('Whether the signup was successful.'),
  isLicenseVerified: z.boolean().describe('Whether the Bar Council License is verified.'),
  message: z.string().describe('A message regarding the signup status.'),
});
export type AdvocateSignupOutput = z.infer<typeof AdvocateSignupOutputSchema>;


const verifyBarCouncilLicense = ai.defineTool({
    name: 'verifyBarCouncilLicense',
    description: 'Verifies a Bar Council License number.',
    inputSchema: z.object({
        licenseNumber: z.string().describe('The Bar Council License number to verify.'),
    }),
    outputSchema: z.object({
        isValid: z.boolean().describe('Whether the license is valid.'),
        advocateName: z.string().describe('The name of the advocate associated with the license if valid.'),
    }),
    },
    async (input) => {
        // MOCK IMPLEMENTATION: In a real application, this would involve
        // checking a database or an external API from the Bar Council.
        console.log(`Verifying license: ${input.licenseNumber}`);
        if (input.licenseNumber.startsWith('BCI/') && input.licenseNumber.length > 5) {
            return {
                isValid: true,
                advocateName: 'Verified Advocate', // Mock name
            };
        }
        return {
            isValid: false,
            advocateName: '',
        };
    }
);


export async function advocateSignup(input: AdvocateSignupInput): Promise<AdvocateSignupOutput> {
  return advocateSignupFlow(input);
}


const advocateSignupFlow = ai.defineFlow({
    name: 'advocateSignupFlow',
    inputSchema: AdvocateSignupInputSchema,
    outputSchema: AdvocateSignupOutputSchema,
    },
    async (input) => {
        const licenseVerificationResult = await verifyBarCouncilLicense({ licenseNumber: input.barCouncilLicense });

        if (!licenseVerificationResult.isValid) {
            return {
                success: false,
                isLicenseVerified: false,
                message: 'Invalid Bar Council License. Please check the number and try again.',
            };
        }

        // In a real app, you would now create the user in your database
        // with the provided email and password, and store their verified status.
        console.log(`Creating user for ${input.email} with verified license.`);

        return {
            success: true,
            isLicenseVerified: true,
            message: `Welcome, ${licenseVerificationResult.advocateName}! Your account has been created successfully.`,
        };
    }
);
