'use server';

/**
 * @fileOverview A strategic account plan generator AI agent.
 *
 * - generateStrategicAccountPlans - A function that generates strategic account plans.
 * - GenerateStrategicAccountPlansInput - The input type for the generateStrategicAccountPlans function.
 * - GenerateStrategicAccountPlansOutput - The return type for the generateStrategicAccountPlans function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStrategicAccountPlansInputSchema = z.object({
  accountName: z.string().describe('The name of the L&A claims account.'),
  businessProblem: z.string().describe('The primary business problem or challenge the account faces.'),
  expectedOutcomes: z.string().describe('The desired outcomes and improvements the account aims to achieve.'),
  currentState: z.string().describe('A description of the current state of the account.'),
  desiredState: z.string().describe('A description of the desired future state of the account.'),
});
export type GenerateStrategicAccountPlansInput = z.infer<typeof GenerateStrategicAccountPlansInputSchema>;

const GenerateStrategicAccountPlansOutputSchema = z.object({
  strategicPlan: z.string().describe('A comprehensive strategic account plan tailored to the account.'),
});
export type GenerateStrategicAccountPlansOutput = z.infer<typeof GenerateStrategicAccountPlansOutputSchema>;

export async function generateStrategicAccountPlans(input: GenerateStrategicAccountPlansInput): Promise<GenerateStrategicAccountPlansOutput> {
  return generateStrategicAccountPlansFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStrategicAccountPlansPrompt',
  input: {schema: GenerateStrategicAccountPlansInputSchema},
  output: {schema: GenerateStrategicAccountPlansOutputSchema},
  prompt: `You are an expert sales leader specializing in L&A Insurance operations, adept at crafting strategic account plans.

  Based on the information provided, you will generate a strategic account plan that addresses the account's business problems, outlines expected outcomes, and provides a roadmap for achieving their desired future state.

  Account Name: {{{accountName}}}
  Business Problem: {{{businessProblem}}}
  Expected Outcomes: {{{expectedOutcomes}}}
  Current State: {{{currentState}}}
  Desired State: {{{desiredState}}}

  Strategic Account Plan:
`,
});

const generateStrategicAccountPlansFlow = ai.defineFlow(
  {
    name: 'generateStrategicAccountPlansFlow',
    inputSchema: GenerateStrategicAccountPlansInputSchema,
    outputSchema: GenerateStrategicAccountPlansOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
