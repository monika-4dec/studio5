'use server';

import {
  generateCustomizedSolutions,
  type GenerateCustomizedSolutionsInput,
} from '@/ai/flows/generate-customized-solutions';
import { z } from 'zod';

const schema = z.object({
  clientNeeds: z.string().min(1, 'Client needs are required.'),
  desiredOutcomes: z.string().min(1, 'Desired outcomes are required.'),
  currentSolutions: z.string().min(1, 'Current solutions are required.'),
  additionalContext: z.string().optional(),
});

export async function getCustomizedSolutions(
  input: GenerateCustomizedSolutionsInput
) {
  const validatedInput = schema.safeParse(input);
  if (!validatedInput.success) {
    return { error: validatedInput.error.flatten() };
  }

  try {
    const result = await generateCustomizedSolutions(validatedInput.data);
    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: { formErrors: ['An unexpected error occurred.'] } };
  }
}
