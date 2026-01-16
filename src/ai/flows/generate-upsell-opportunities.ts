'use server';
/**
 * @fileOverview Generates upsell opportunities and potential financial impacts using GenAI-powered predictive models.
 *
 * - generateUpsellOpportunities - A function that generates upsell opportunities.
 * - GenerateUpsellOpportunitiesInput - The input type for the generateUpsellOpportunities function.
 * - GenerateUpsellOpportunitiesOutput - The return type for the generateUpsellOpportunities function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateUpsellOpportunitiesInputSchema = z.object({
  accountName: z.string().describe('The name of the L&A claims account.'),
  currentServices: z.string().describe('A description of the current services provided to the account.'),
  clientStrategicNeeds: z.string().describe('A description of the client strategic needs.'),
  desiredOutcomes: z.string().describe('A description of the desired outcomes.'),
});
export type GenerateUpsellOpportunitiesInput = z.infer<typeof GenerateUpsellOpportunitiesInputSchema>;

const GenerateUpsellOpportunitiesOutputSchema = z.object({
  upsellOpportunities: z.array(
    z.object({
      opportunity: z.string().describe('A description of the upsell opportunity.'),
      potentialFinancialImpact: z.string().describe('The potential financial impact of the upsell opportunity.'),
    })
  ).describe('A list of upsell opportunities and their potential financial impacts.'),
  summary: z.string().describe('A summary of the upsell opportunities.'),
});
export type GenerateUpsellOpportunitiesOutput = z.infer<typeof GenerateUpsellOpportunitiesOutputSchema>;

export async function generateUpsellOpportunities(input: GenerateUpsellOpportunitiesInput): Promise<GenerateUpsellOpportunitiesOutput> {
  return generateUpsellOpportunitiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateUpsellOpportunitiesPrompt',
  input: {schema: GenerateUpsellOpportunitiesInputSchema},
  output: {schema: GenerateUpsellOpportunitiesOutputSchema},
  prompt: `You are an expert sales leader in L&A Insurance operations. Given the current services, client strategic needs and desired outcomes for the {{{accountName}}} account, identify upsell opportunities and their potential financial impact.

Current Services: {{{currentServices}}}
Client Strategic Needs: {{{clientStrategicNeeds}}}
Desired Outcomes: {{{desiredOutcomes}}}

Format your response as a JSON object with an array of upsell opportunities, each with a description and potential financial impact, and a summary of the opportunities.
`,
});

const generateUpsellOpportunitiesFlow = ai.defineFlow(
  {
    name: 'generateUpsellOpportunitiesFlow',
    inputSchema: GenerateUpsellOpportunitiesInputSchema,
    outputSchema: GenerateUpsellOpportunitiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
