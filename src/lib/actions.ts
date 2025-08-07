'use server';

import {
  financialSummaryGeneration,
  type FinancialSummaryInput,
} from '@/ai/flows/financial-summary-generation';

export async function generateSummary(input: FinancialSummaryInput) {
  try {
    const result = await financialSummaryGeneration(input);
    return { success: true, summary: result.summary };
  } catch (error) {
    console.error('Error generating financial summary:', error);
    return {
      success: false,
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}
