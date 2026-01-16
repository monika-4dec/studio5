'use server';

import {
  generateStrategicAccountPlans,
  type GenerateStrategicAccountPlansInput,
} from '@/ai/flows/generate-strategic-account-plans';
import { z } from 'zod';

const schema = z.object({
  accountName: z.string().min(1, 'Account name is required.'),
  businessProblem: z.string().min(1, 'Business problem is required.'),
  expectedOutcomes: z.string().min(1, 'Expected outcomes are required.'),
  currentState: z.string().min(1, 'Current state is required.'),
  desiredState: z.string().min(1, 'Desired state is required.'),
});

export async function getStrategicPlan(
  input: GenerateStrategicAccountPlansInput
) {
  const validatedInput = schema.safeParse(input);
  if (!validatedInput.success) {
    return { error: validatedInput.error.flatten() };
  }

  try {
    const result = await generateStrategicAccountPlans(validatedInput.data);
    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: { formErrors: ['An unexpected error occurred.'] } };
  }
}
