'use server';

import { intelligentFormat, type IntelligentFormatInput } from '@/ai/flows/intelligent-formatting-assistant';

export async function formatTextAction(input: IntelligentFormatInput) {
  try {
    // Artificial delay to show loading state
    await new Promise(resolve => setTimeout(resolve, 1000));
    const result = await intelligentFormat(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to format text: ${errorMessage}` };
  }
}
