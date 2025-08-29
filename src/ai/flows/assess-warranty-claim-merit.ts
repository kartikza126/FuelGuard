// 'use server';

/**
 * @fileOverview Assesses the merit of a warranty claim based on service and fuel logs.
 *
 * - assessWarrantyClaimMerit - A function that assesses the merit of a warranty claim.
 * - AssessWarrantyClaimMeritInput - The input type for the assessWarrantyClaimMerit function.
 * - AssessWarrantyClaimMeritOutput - The return type for the assessWarrantyClaimMerit function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessWarrantyClaimMeritInputSchema = z.object({
  serviceLogs: z
    .string()
    .describe('Service logs in JSON format.')
    .optional(),
  fuelLogs: z
    .string()
    .describe('Fuel logs in JSON format.')
    .optional(),
});

export type AssessWarrantyClaimMeritInput = z.infer<typeof AssessWarrantyClaimMeritInputSchema>;

const AssessWarrantyClaimMeritOutputSchema = z.object({
  claimMerit: z
    .string()
    .describe(
      'A summary of the likelihood of a successful warranty claim, potential recourse, and information about existing E20 claims.'
    ),
});

export type AssessWarrantyClaimMeritOutput = z.infer<typeof AssessWarrantyClaimMeritOutputSchema>;

export async function assessWarrantyClaimMerit(input: AssessWarrantyClaimMeritInput): Promise<AssessWarrantyClaimMeritOutput> {
  return assessWarrantyClaimMeritFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessWarrantyClaimMeritPrompt',
  input: {schema: AssessWarrantyClaimMeritInputSchema},
  output: {schema: AssessWarrantyClaimMeritOutputSchema},
  prompt: `You are an expert legal assistant specializing in warranty claims related to E20 fuel incompatibility issues.

You will assess the provided service and fuel logs to determine the likelihood of a successful warranty claim. Also, provide information about existing E20 claims and potential recourse available to the user.

Service Logs: {{{serviceLogs}}}
Fuel Logs: {{{fuelLogs}}}

Provide a detailed summary of your assessment in claimMerit field.`,
});

const assessWarrantyClaimMeritFlow = ai.defineFlow(
  {
    name: 'assessWarrantyClaimMeritFlow',
    inputSchema: AssessWarrantyClaimMeritInputSchema,
    outputSchema: AssessWarrantyClaimMeritOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
