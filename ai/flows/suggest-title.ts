// src/ai/flows/suggest-title.ts
'use server';
/**
 * @fileOverview A flow for generating title suggestions for content.
 *
 * - generateTitleSuggestions - A function that generates title suggestions for a given content.
 * - GenerateTitleSuggestionsInput - The input type for the generateTitleSuggestions function.
 * - GenerateTitleSuggestionsOutput - The return type for the generateTitleSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTitleSuggestionsInputSchema = z.object({
  content: z.string().describe('The content to generate title suggestions for.'),
});
export type GenerateTitleSuggestionsInput = z.infer<typeof GenerateTitleSuggestionsInputSchema>;

const GenerateTitleSuggestionsOutputSchema = z.object({
  titleSuggestions: z.array(z.string()).describe('An array of title suggestions.'),
});
export type GenerateTitleSuggestionsOutput = z.infer<typeof GenerateTitleSuggestionsOutputSchema>;

export async function generateTitleSuggestions(input: GenerateTitleSuggestionsInput): Promise<GenerateTitleSuggestionsOutput> {
  return generateTitleSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTitleSuggestionsPrompt',
  input: {schema: GenerateTitleSuggestionsInputSchema},
  output: {schema: GenerateTitleSuggestionsOutputSchema},
  prompt: `You are an expert in generating compelling and SEO-optimized titles for content.

  Generate 5 title suggestions for the following content:

  Content: {{{content}}}

  Format the output as a JSON array of strings.`,
});

const generateTitleSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateTitleSuggestionsFlow',
    inputSchema: GenerateTitleSuggestionsInputSchema,
    outputSchema: GenerateTitleSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
