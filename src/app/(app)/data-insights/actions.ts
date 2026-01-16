'use server';

import {
  generateDataInsights,
} from '@/ai/flows/generate-data-insights';

export async function getInsights(dataset: string) {
  if (!dataset) {
    return { error: 'Dataset is empty.' };
  }
  
  try {
    const result = await generateDataInsights({ dataset });
    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred while generating insights.' };
  }
}
