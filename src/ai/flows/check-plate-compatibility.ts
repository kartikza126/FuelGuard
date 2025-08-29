'use server';

/**
 * @fileOverview Checks vehicle E20 compatibility using a license plate number.
 *
 * - checkPlateCompatibility - A function that handles the compatibility check.
 * - CheckPlateCompatibilityInput - The input type for the checkPlateCompatibility function.
 * - CheckPlateCompatibilityOutput - The return type for the checkPlateCompatibility function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CheckPlateCompatibilityInputSchema = z.object({
  plateNumber: z.string().describe('The Indian license plate number of the vehicle.'),
});
export type CheckPlateCompatibilityInput = z.infer<typeof CheckPlateCompatibilityInputSchema>;

const CheckPlateCompatibilityOutputSchema = z.object({
  status: z.enum(['compatible', 'incompatible', 'unknown']).describe("The compatibility status of the vehicle."),
  message: z.string().describe("A user-friendly message explaining the result and providing recommendations."),
});
export type CheckPlateCompatibilityOutput = z.infer<typeof CheckPlateCompatibilityOutputSchema>;

export async function checkPlateCompatibility(input: CheckPlateCompatibilityInput): Promise<CheckPlateCompatibilityOutput> {
  return checkPlateCompatibilityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'checkPlateCompatibilityPrompt',
  input: {schema: CheckPlateCompatibilityInputSchema},
  output: {schema: CheckPlateCompatibilityOutputSchema},
  prompt: `You are an expert vehicle registration data analyst for the Indian market. Your task is to determine E20 fuel compatibility from a license plate number.

You will receive an Indian license plate number. Based on the RTO code (the first two letters) and registration year patterns within the plate, you will infer the vehicle's likely manufacturing date.

Use this knowledge to determine compatibility:
- Most vehicles manufactured after April 2018 are E20 compatible.
- Most vehicles manufactured before 2010 are NOT E20 compatible.
- For vehicles between 2010 and 2018, the compatibility is 'unknown'.

Based on the license plate {{{plateNumber}}}, determine the status ('compatible', 'incompatible', or 'unknown') and provide a clear, user-friendly message explaining your reasoning and advising the user to confirm with their manufacturer. Be polite and helpful. Do not mention that you are an AI.`,
});

const checkPlateCompatibilityFlow = ai.defineFlow(
  {
    name: 'checkPlateCompatibilityFlow',
    inputSchema: CheckPlateCompatibilityInputSchema,
    outputSchema: CheckPlateCompatibilityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
