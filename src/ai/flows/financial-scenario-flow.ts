'use server';
/**
 * @fileOverview A flow for analyzing a user's financial "what if" scenarios.
 *
 * - analyzeFinancialScenario - A function that provides an outcome projection for a financial scenario.
 * - FinancialScenarioInput - The input type for the analyzeFinancialScenario function.
 * - FinancialScenarioOutput - The return type for the analyzeFinancialScenario function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FinancialScenarioInputSchema = z.object({
  scenario: z.string().describe("The user's 'what if' financial scenario. For example, 'What if I reduce my dining out budget by $150 per month and put that towards my vacation goal?'"),
  transactions: z.array(z.object({
    id: z.string(),
    date: z.string(),
    description: z.string(),
    amount: z.number(),
    type: z.enum(['Income', 'Expense']),
    category: z.string(),
  })).describe('A list of recent transactions to provide context.'),
   savingsGoals: z.array(z.object({
    id: z.string(),
    name: z.string(),
    target: z.number(),
    current: z.number(),
    deadline: z.string(),
  })).describe('Current savings goals.'),
   budget: z.record(z.string(), z.number()).describe('Current monthly budget for different categories.'),
});
export type FinancialScenarioInput = z.infer<typeof FinancialScenarioInputSchema>;

const FinancialScenarioOutputSchema = z.object({
  projection: z.string().describe('A detailed projection of the likely financial outcome of the scenario.'),
  recommendations: z.array(z.string()).describe('A list of actionable recommendations based on the scenario.'),
  potentialRisks: z.array(z.string()).describe('A list of potential risks or downsides to consider.'),
});
export type FinancialScenarioOutput = z.infer<typeof FinancialScenarioOutputSchema>;

export async function analyzeFinancialScenario(input: FinancialScenarioInput): Promise<FinancialScenarioOutput> {
  return financialScenarioFlow(input);
}

const financialScenarioPrompt = ai.definePrompt({
  name: 'financialScenarioPrompt',
  input: { schema: FinancialScenarioInputSchema },
  output: { schema: FinancialScenarioOutputSchema },
  prompt: `You are an expert financial analyst. A user wants to understand the impact of a potential financial decision.

Analyze the user's scenario based on their current financial data (transactions, budget, savings goals) and project the outcome.

**User's "What If" Scenario:**
"{{scenario}}"

**Current Financial Context:**
- You can reference the user's budget, recent transactions, and savings goals which are provided in the input.

**Your Task:**
1.  **Project Outcome:** Clearly explain the likely financial outcome of this scenario. Be specific and use numbers where possible.
2.  **Provide Recommendations:** Offer a few actionable recommendations related to the scenario.
3.  **Identify Potential Risks:** Highlight any potential risks or downsides the user should be aware of.
`,
});

const financialScenarioFlow = ai.defineFlow(
  {
    name: 'financialScenarioFlow',
    inputSchema: FinancialScenarioInputSchema,
    outputSchema: FinancialScenarioOutputSchema,
  },
  async (input) => {
    const { output } = await financialScenarioPrompt(input);
    return output!;
  }
);
