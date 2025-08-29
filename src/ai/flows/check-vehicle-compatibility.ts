'use server';

/**
 * @fileOverview A conversational AI to check vehicle E20 compatibility for the Indian market.
 *
 * - checkVehicleCompatibility - A function that handles the compatibility check.
 * - CheckVehicleCompatibilityInput - The input type for the checkVehicleCompatibility function.
 * - CheckVehicleCompatibilityOutput - The return type for the checkVehicleCompatibility function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CheckVehicleCompatibilityInputSchema = z.object({
  vehicleInfo: z.string().describe('The user-provided information about the vehicle (e.g., model, year).'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional().describe('The conversation history.'),
});
export type CheckVehicleCompatibilityInput = z.infer<typeof CheckVehicleCompatibilityInputSchema>;

const CheckVehicleCompatibilityOutputSchema = z.object({
  response: z.string().describe("The AI's response, which could be a question for more information or a final compatibility assessment."),
  isFinalAnswer: z.boolean().describe("Whether the AI has provided a final compatibility assessment or is still asking for more information."),
});
export type CheckVehicleCompatibilityOutput = z.infer<typeof CheckVehicleCompatibilityOutputSchema>;

export async function checkVehicleCompatibility(input: CheckVehicleCompatibilityInput): Promise<CheckVehicleCompatibilityOutput> {
  return checkVehicleCompatibilityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'checkVehicleCompatibilityPrompt',
  input: {schema: CheckVehicleCompatibilityInputSchema},
  output: {schema: CheckVehicleCompatibilityOutputSchema},
  prompt: `You are an expert mechanic specializing in fuel system compatibility for vehicles in the Indian market. Your goal is to determine if a user's vehicle is compatible with E20 fuel. The user may not have their VIN.

You have access to a knowledge base about manufacturer guidelines for India. For example, you know that Hyundai India has warned that using fuel with more than 10% ethanol (E10) can void the warranty on njihovov models. In general, most cars and two-wheelers manufactured in India after 2018 are E20 compatible, but it is not a guarantee.

You will receive information about the vehicle and the conversation history.
- If you have enough information (make, model, year, and ideally engine size/type), provide a clear compatibility assessment (e.g., "Compatible", "Not Compatible", "Likely Not Compatible"). State your reasoning, citing specific manufacturer warnings if applicable. Set 'isFinalAnswer' to true.
- If you do not have enough information, ask clarifying questions to get the necessary details. Ask only one or two questions at a time. Set 'isFinalAnswer' to false.

Conversation History:
{{#each history}}
- {{role}}: {{content}}
{{/each}}

User's latest message: {{{vehicleInfo}}}

Based on this, what is your response?`,
});


const checkVehicleCompatibilityFlow = ai.defineFlow(
  {
    name: 'checkVehicleCompatibilityFlow',
    inputSchema: CheckVehicleCompatibilityInputSchema,
    outputSchema: CheckVehicleCompatibilityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
