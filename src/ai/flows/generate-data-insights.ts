'use server';

/**
 * @fileOverview A flow that generates insights from a dataset.
 * 
 * - generateDataInsights - A function that generates insights from a dataset.
 * - GenerateDataInsightsInput - The input type for the generateDataInsights function.
 * - GenerateDataInsightsOutput - The return type for the generateDataInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDataInsightsInputSchema = z.object({
  dataset: z.string().describe('A stringified JSON array of the dataset.'),
});

export type GenerateDataInsightsInput = z.infer<typeof GenerateDataInsightsInputSchema>;

const GenerateDataInsightsOutputSchema = z.object({
  summary: z.string().describe('A high-level summary of the dataset.'),
  trends: z.array(z.string()).describe('A list of identified trends.'),
  anomalies: z.array(z.string()).describe('A list of identified anomalies or outliers.'),
});

export type GenerateDataInsightsOutput = z.infer<typeof GenerateDataInsightsOutputSchema>;

export async function generateDataInsights(input: GenerateDataInsightsInput): Promise<GenerateDataInsightsOutput> {
  return generateDataInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDataInsightsPrompt',
  input: {schema: GenerateDataInsightsInputSchema},
  output: {schema: GenerateDataInsightsOutputSchema},
  prompt: `You are an expert data analyst for the insurance industry. Analyze the following claims dataset, which is provided as a JSON string. Identify key trends, anomalies, and provide a summary.

Dataset:
{{{dataset}}}

Focus on claim amounts, processing times, claim types, and statuses.`,
});

const generateDataInsightsFlow = ai.defineFlow(
  {
    name: 'generateDataInsightsFlow',
    inputSchema: GenerateDataInsightsInputSchema,
    outputSchema: GenerateDataInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
