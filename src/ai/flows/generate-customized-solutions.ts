'use server';

/**
 * @fileOverview A flow that leverages GenAI to generate customized end-to-end EXL solutions based on client needs.
 *
 * - generateCustomizedSolutions - A function that generates customized EXL solutions.
 * - GenerateCustomizedSolutionsInput - The input type for the generateCustomizedSolutions function.
 * - GenerateCustomizedSolutionsOutput - The return type for the generateCustomizedSolutions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCustomizedSolutionsInputSchema = z.object({
  clientNeeds: z.string().describe('Specific needs and challenges of the client.'),
  desiredOutcomes: z.string().describe('Desired outcomes and objectives for the client.'),
  currentSolutions: z.string().describe('Current solutions in place for the client.'),
  additionalContext: z.string().optional().describe('Any additional context or information.'),
});

export type GenerateCustomizedSolutionsInput = z.infer<typeof GenerateCustomizedSolutionsInputSchema>;

const GenerateCustomizedSolutionsOutputSchema = z.object({
  solutionOverview: z.string().describe('An overview of the proposed EXL solution.'),
  keyComponents: z.string().describe('Key components and features of the solution.'),
  expectedBenefits: z.string().describe('Expected benefits and ROI of the solution.'),
  implementationRoadmap: z.string().describe('A high-level implementation roadmap.'),
});

export type GenerateCustomizedSolutionsOutput = z.infer<typeof GenerateCustomizedSolutionsOutputSchema>;

export async function generateCustomizedSolutions(input: GenerateCustomizedSolutionsInput): Promise<GenerateCustomizedSolutionsOutput> {
  return generateCustomizedSolutionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCustomizedSolutionsPrompt',
  input: {schema: GenerateCustomizedSolutionsInputSchema},
  output: {schema: GenerateCustomizedSolutionsOutputSchema},
  prompt: `You are a sales expert specializing in creating end-to-end EXL solutions for L&A Insurance operations. Based on the client's needs, desired outcomes, and current solutions, generate a customized EXL solution, highlighting key components, expected benefits, and a high-level implementation roadmap.

Client Needs: {{{clientNeeds}}}
Desired Outcomes: {{{desiredOutcomes}}}
Current Solutions: {{{currentSolutions}}}
Additional Context: {{{additionalContext}}}

Solution Overview:
Key Components:
Expected Benefits:
Implementation Roadmap:`,
});

const generateCustomizedSolutionsFlow = ai.defineFlow(
  {
    name: 'generateCustomizedSolutionsFlow',
    inputSchema: GenerateCustomizedSolutionsInputSchema,
    outputSchema: GenerateCustomizedSolutionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
