'use server';

import { improveText, ImproveTextInput } from '@/ai/flows/text-improver-flow';
import { summarizeText, SummarizeTextInput } from '@/ai/flows/text-summarization-flow';
import { changeTone, ChangeToneInput } from '@/ai/flows/tone-changer-flow';

export async function runImproveText(input: ImproveTextInput) {
  try {
    const result = await improveText(input);
    return { data: result.improvedText, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: 'Failed to improve text. Please try again.' };
  }
}

export async function runSummarizeText(input: SummarizeTextInput) {
  try {
    const result = await summarizeText(input);
    return { data: result.summary, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: 'Failed to summarize text. Please try again.' };
  }
}

export async function runChangeTone(input: ChangeToneInput) {
  try {
    const result = await changeTone(input);
    return { data: result.transformedText, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: 'Failed to change tone. Please try again.' };
  }
}
