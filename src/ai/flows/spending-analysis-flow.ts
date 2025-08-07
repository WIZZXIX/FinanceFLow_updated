'use server';
/**
 * @fileOverview A flow for analyzing a user's spending habits and providing insights.
 *
 * - getSpendingAnalysis - A function that provides a summary, tips, and concerns based on spending.
 * - SpendingAnalysisInput - The input type for the getSpendingAnalysis function.
 * - SpendingAnalysisOutput - The return type for the getSpendingAnalysis function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TransactionSchema = z.object({
    id: z.string(),
    date: z.string(),
    description: z.string(),
    amount: z.number(),
    type: z.enum(['Income', 'Expense']),
    category: z.string(),
});

const SpendingAnalysisInputSchema = z.object({
  transactions: z.array(TransactionSchema).describe("A list of the user's recent transactions."),
});
export type SpendingAnalysisInput = z.infer<typeof SpendingAnalysisInputSchema>;

const SpendingAnalysisOutputSchema = z.object({
  summary: z.string().describe('A brief, overall summary of the user\'s spending habits.'),
  improvementTips: z.array(z.string()).describe('A list of 2-3 actionable tips for financial improvement.'),
  potentialConcerns: z.array(z.string()).describe('A list of potential financial concerns or areas to watch.'),
});
export type SpendingAnalysisOutput = z.infer<typeof SpendingAnalysisOutputSchema>;

export async function getSpendingAnalysis(input: SpendingAnalysisInput): Promise<SpendingAnalysisOutput> {
  return spendingAnalysisFlow(input);
}

const spendingAnalysisPrompt = ai.definePrompt({
  name: 'spendingAnalysisPrompt',
  input: { schema: SpendingAnalysisInputSchema },
  output: { schema: SpendingAnalysisOutputSchema },
  prompt: `You are an expert financial advisor. Analyze the following list of user transactions to provide a spending summary, 2-3 improvement tips, and any potential concerns. Be concise, friendly, and helpful.

**Transactions:**
{{#each transactions}}
- \${{amount}} on {{category}} ({{description}}) on {{date}}
{{/each}}

Analyze the spending patterns and generate a report.
`,
});

const spendingAnalysisFlow = ai.defineFlow(
  {
    name: 'spendingAnalysisFlow',
    inputSchema: SpendingAnalysisInputSchema,
    outputSchema: SpendingAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await spendingAnalysisPrompt(input);
    return output!;
  }
);
