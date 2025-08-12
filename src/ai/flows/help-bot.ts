/**
 * @fileOverview An AI Help bot for the Stellar Leap platform.
 *
 * - askHelpBot - A function that handles the help bot query.
 * - AskHelpBotInput - The input type for the askHelpBot function.
 * - AskHelpBotOutput - The return type for the askHelpBot function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskHelpBotInputSchema = z.object({
  question: z.string().describe("The user's question for the help bot."),
});
export type AskHelpBotInput = z.infer<typeof AskHelpBotInputSchema>;

const AskHelpBotOutputSchema = z.object({
  answer: z.string().describe("The AI-generated answer to the user's question."),
});
export type AskHelpBotOutput = z.infer<typeof AskHelpBotOutputSchema>;

export async function askHelpBot(input: AskHelpBotInput): Promise<AskHelpBotOutput> {
  return helpBotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'helpBotPrompt',
  input: {schema: AskHelpBotInputSchema},
  output: {schema: AskHelpBotOutputSchema},
  prompt: `You are an AI assistant for the Stellar Leap Ambassador Program. Your goal is to help ambassadors with their questions about the program.

  User's question: {{{question}}}

  Provide a helpful and concise answer.`,
});

const helpBotFlow = ai.defineFlow(
  {
    name: 'helpBotFlow',
    inputSchema: AskHelpBotInputSchema,
    outputSchema: AskHelpBotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
