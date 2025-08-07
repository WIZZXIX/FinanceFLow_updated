'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a summary of a user's financial activities.
 *
 * @exports financialSummaryGeneration - A function that generates a financial summary.
 * @exports FinancialSummaryInput - The input type for the financialSummaryGeneration function.
 * @exports FinancialSummaryOutput - The return type for the financialSummaryGeneration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FinancialSummaryInputSchema = z.object({
  income: z.number().describe('Total income for the period.'),
  expenses: z.number().describe('Total expenses for the period.'),
  startDate: z.string().describe('The start date for the period (YYYY-MM-DD).'),
  endDate: z.string().describe('The end date for the period (YYYY-MM-DD).'),
  additionalContext: z.string().optional().describe('Optional additional context or details to include in the summary.'),
});
export type FinancialSummaryInput = z.infer<typeof FinancialSummaryInputSchema>;

const FinancialSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the user\'s financial activities over the specified period.'),
});
export type FinancialSummaryOutput = z.infer<typeof FinancialSummaryOutputSchema>;

export async function financialSummaryGeneration(input: FinancialSummaryInput): Promise<FinancialSummaryOutput> {
  return financialSummaryGenerationFlow(input);
}

const financialSummaryPrompt = ai.definePrompt({
  name: 'financialSummaryPrompt',
  input: {schema: FinancialSummaryInputSchema},
  output: {schema: FinancialSummaryOutputSchema},
  prompt: `You are a personal finance expert. Generate a concise summary of financial activities for the period between {{startDate}} and {{endDate}}.

  Include the total income: {{income}}
  Include the total expenses: {{expenses}}

  {% if additionalContext %}Additional Context: {{additionalContext}}{% endif %}

  Summary:`,
});

const financialSummaryGenerationFlow = ai.defineFlow(
  {
    name: 'financialSummaryGenerationFlow',
    inputSchema: FinancialSummaryInputSchema,
    outputSchema: FinancialSummaryOutputSchema,
  },
  async input => {
    const {output} = await financialSummaryPrompt(input);
    return output!;
  }
);
