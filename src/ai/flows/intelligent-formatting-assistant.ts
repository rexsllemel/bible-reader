'use server';

/**
 * @fileOverview A flow that intelligently formats selected Bible passages by removing non-verse content.
 *
 * - intelligentFormat - A function that takes raw text and returns clean, formatted scripture.
 * - IntelligentFormatInput - The input type for the intelligentFormat function.
 * - IntelligentFormatOutput - The return type for the intelligentFormat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentFormatInputSchema = z.object({
  rawText: z
    .string()
    .describe(
      'Raw text containing Bible passages, possibly with footnotes, chapter headings, or other non-verse content.'
    ),
});
export type IntelligentFormatInput = z.infer<typeof IntelligentFormatInputSchema>;

const IntelligentFormatOutputSchema = z.object({
  formattedText: z
    .string()
    .describe('Clean, formatted Bible passages with non-verse content removed.'),
});
export type IntelligentFormatOutput = z.infer<typeof IntelligentFormatOutputSchema>;

export async function intelligentFormat(input: IntelligentFormatInput): Promise<IntelligentFormatOutput> {
  return intelligentFormatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentFormatPrompt',
  input: {schema: IntelligentFormatInputSchema},
  output: {schema: IntelligentFormatOutputSchema},
  prompt: `You are an AI assistant designed to format Bible passages by removing any non-scripture content like footnotes, chapter headings, and other extraneous text.

  Given the following raw text, please extract and format only the Bible verses, removing anything that is not part of the scripture itself.

  Raw Text: {{{rawText}}}

  Formatted Text:`, // Output should be the cleaned scripture text
});

const intelligentFormatFlow = ai.defineFlow(
  {
    name: 'intelligentFormatFlow',
    inputSchema: IntelligentFormatInputSchema,
    outputSchema: IntelligentFormatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
