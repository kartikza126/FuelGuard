// 'use server'

/**
 * @fileOverview Summarizes information about existing E20 claims.
 *
 * - summarizeE20Claims - A function that summarizes information about existing E20 claims.
 * - SummarizeE20ClaimsInput - The input type for the summarizeE20Claims function.
 * - SummarizeE20ClaimsOutput - The return type for the summarizeE20Claims function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeE20ClaimsInputSchema = z.object({
  serviceLogs: z
    .string()
    .describe('The service logs for the vehicle.'),
  fuelLogs: z
    .string()
    .describe('The fuel logs for the vehicle, including fuel type used.'),
  vehicleVin: z
    .string()
    .describe('The Vehicle Identification Number (VIN) of the vehicle.'),
});
export type SummarizeE20ClaimsInput = z.infer<typeof SummarizeE20ClaimsInputSchema>;

const SummarizeE20ClaimsOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A summary of information about existing E20 claims similar to the user\'s situation, including common issues and potential outcomes.'
    ),
});
export type SummarizeE20ClaimsOutput = z.infer<typeof SummarizeE20ClaimsOutputSchema>;

export async function summarizeE20Claims(input: SummarizeE20ClaimsInput): Promise<SummarizeE20ClaimsOutput> {
  return summarizeE20ClaimsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeE20ClaimsPrompt',
  input: {schema: SummarizeE20ClaimsInputSchema},
  output: {schema: SummarizeE20ClaimsOutputSchema},
  prompt: `You are an expert legal assistant who is knowledgeable about E20 fuel claims.

  Based on the service logs, fuel logs, and vehicle VIN provided, summarize information about existing E20 claims similar to the user's situation. 
  The summary should include common issues found in similar claims and potential outcomes.

  Service Logs: {{{serviceLogs}}}
  Fuel Logs: {{{fuelLogs}}}
  Vehicle VIN: {{{vehicleVin}}}
  `,
});

const summarizeE20ClaimsFlow = ai.defineFlow(
  {
    name: 'summarizeE20ClaimsFlow',
    inputSchema: SummarizeE20ClaimsInputSchema,
    outputSchema: SummarizeE20ClaimsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
