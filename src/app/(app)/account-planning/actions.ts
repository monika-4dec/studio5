'use server';

import {
  generateUpsellOpportunities,
  type GenerateUpsellOpportunitiesInput,
} from '@/ai/flows/generate-upsell-opportunities';
import { z } from 'zod';

const schema = z.object({
  accountName: z.string().min(1, 'Account name is required.'),
  currentServices: z.string().min(1, 'Current services are required.'),
  clientStrategicNeeds: z.string().min(1, 'Client strategic needs are required.'),
  desiredOutcomes: z.string().min(1, 'Desired outcomes are required.'),
});

export async function getUpsellOpportunities(
  input: GenerateUpsellOpportunitiesInput
) {
  const validatedInput = schema.safeParse(input);
  if (!validatedInput.success) {
    return { error: validatedInput.error.flatten() };
  }

  try {
    const result = await generateUpsellOpportunities(validatedInput.data);
    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: { formErrors: ['An unexpected error occurred.'] } };
  }
}
