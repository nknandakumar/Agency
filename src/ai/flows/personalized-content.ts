'use server';
/**
 * @fileOverview A content personalization AI agent.
 *
 * - personalizeContent - A function that handles the content personalization process.
 * - PersonalizeContentInput - The input type for the personalizeContent function.
 * - PersonalizeContentOutput - The return type for the personalizeContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeContentInputSchema = z.object({
  userHistory: z
    .string()
    .describe(
      'A description of the user browsing history, including pages visited, time spent on each page, and any actions taken (e.g., button clicks, form submissions).'
    ),
  originalContent: z.string().describe('The original content of the website.'),
});
export type PersonalizeContentInput = z.infer<typeof PersonalizeContentInputSchema>;

const PersonalizeContentOutputSchema = z.object({
  personalizedContent: z.string().describe('The personalized content adapted to the user.'),
});
export type PersonalizeContentOutput = z.infer<typeof PersonalizeContentOutputSchema>;

export async function personalizeContent(input: PersonalizeContentInput): Promise<PersonalizeContentOutput> {
  return personalizeContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeContentPrompt',
  input: {schema: PersonalizeContentInputSchema},
  output: {schema: PersonalizeContentOutputSchema},
  prompt: `You are an AI expert in website content personalization. Your goal is to adapt the website content based on the user\'s browsing behavior to increase conversion rates.

User History: {{{userHistory}}}

Original Content: {{{originalContent}}}

Based on the user history, rewrite the original content to be more relevant and engaging to the user. Focus on highlighting aspects of the content that align with the user\'s demonstrated interests and needs. The goal is to make the user more likely to convert into a customer.
`,
});

const personalizeContentFlow = ai.defineFlow(
  {
    name: 'personalizeContentFlow',
    inputSchema: PersonalizeContentInputSchema,
    outputSchema: PersonalizeContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
