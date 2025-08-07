'use server';

import {
  financialSummaryGeneration,
  type FinancialSummaryInput,
} from '@/ai/flows/financial-summary-generation';
import { savingsAdvice, type SavingsAdviceInput } from '@/ai/flows/savings-advice-flow';
import { getSpendingAnalysis as getSpendingAnalysisFlow, type SpendingAnalysisInput } from '@/ai/flows/spending-analysis-flow';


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

export async function getSavingsAdvice(input: SavingsAdviceInput) {
    try {
        const result = await savingsAdvice(input);
        return { success: true, advice: result.advice };
    } catch (error) {
        console.error('Error getting savings advice:', error);
        return {
            success: false,
            error: 'An unexpected error occurred while getting AI advice. Please try again.',
        };
    }
}

export async function getSpendingAnalysis(input: SpendingAnalysisInput) {
    try {
        const result = await getSpendingAnalysisFlow(input);
        return { success: true, analysis: result };
    } catch (error) {
        console.error('Error getting spending analysis:', error);
        return {
            success: false,
            error: 'An unexpected error occurred while getting AI analysis. Please try again.',
        };
    }
}
