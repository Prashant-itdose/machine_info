'use server';

/**
 * @fileOverview Suggests parameter aliases based on the selected Machine Parameter.
 *
 * - suggestParameterAliases - A function that suggests parameter aliases.
 * - SuggestParameterAliasesInput - The input type for the suggestParameterAliases function.
 * - SuggestParameterAliasesOutput - The return type for the suggestParameterAliases function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestParameterAliasesInputSchema = z.object({
  machineParameter: z
    .string()
    .describe('The selected machine parameter for which to suggest aliases.'),
});
export type SuggestParameterAliasesInput = z.infer<
  typeof SuggestParameterAliasesInputSchema
>;

const SuggestParameterAliasesOutputSchema = z.object({
  aliases: z
    .array(z.string())
    .describe('An array of suggested parameter aliases.'),
});
export type SuggestParameterAliasesOutput = z.infer<
  typeof SuggestParameterAliasesOutputSchema
>;

export async function suggestParameterAliases(
  input: SuggestParameterAliasesInput
): Promise<SuggestParameterAliasesOutput> {
  return suggestParameterAliasesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestParameterAliasesPrompt',
  input: {schema: SuggestParameterAliasesInputSchema},
  output: {schema: SuggestParameterAliasesOutputSchema},
  prompt: `You are an expert at suggesting parameter aliases for machine parameters.

  Given the machine parameter "{{machineParameter}}", suggest three aliases that are meaningful and standardized.
  Return them as a JSON array of strings.
  `,
});

const suggestParameterAliasesFlow = ai.defineFlow(
  {
    name: 'suggestParameterAliasesFlow',
    inputSchema: SuggestParameterAliasesInputSchema,
    outputSchema: SuggestParameterAliasesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
