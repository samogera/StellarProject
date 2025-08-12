// Opportunity recommendations AI agent.
//
// - getOpportunityRecommendations - A function that handles the opportunity recommendation process.
// - GetOpportunityRecommendationsInput - The input type for the getOpportunityRecommendations function.
// - GetOpportunityRecommendationsOutput - The return type for the getOpportunityRecommendations function.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetOpportunityRecommendationsInputSchema = z.object({
  interests: z
    .string()
    .describe('The users interests to find personalized opportunities.'),
  qualifications: z.string().describe('The qualifications of the user.'),
  opportunities: z.string().describe('The list of opportunities to filter from.'),
});
export type GetOpportunityRecommendationsInput = z.infer<typeof GetOpportunityRecommendationsInputSchema>;

const GetOpportunityRecommendationsOutputSchema = z.object({
  recommendations: z.string().describe('The personalized recommendations for the user.'),
});
export type GetOpportunityRecommendationsOutput = z.infer<typeof GetOpportunityRecommendationsOutputSchema>;

export async function getOpportunityRecommendations(input: GetOpportunityRecommendationsInput): Promise<GetOpportunityRecommendationsOutput> {
  return opportunityRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'opportunityRecommendationsPrompt',
  input: {schema: GetOpportunityRecommendationsInputSchema},
  output: {schema: GetOpportunityRecommendationsOutputSchema},
  prompt: `You are an AI assistant helping ambassadors to find personalized opportunities.

  Given the following information about the user:
  Interests: {{{interests}}}
  Qualifications: {{{qualifications}}}

  And the following list of opportunities:
  {{{opportunities}}}

  Recommend opportunities that are personalized and relevant to the user.`,
});

const opportunityRecommendationsFlow = ai.defineFlow(
  {
    name: 'opportunityRecommendationsFlow',
    inputSchema: GetOpportunityRecommendationsInputSchema,
    outputSchema: GetOpportunityRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
