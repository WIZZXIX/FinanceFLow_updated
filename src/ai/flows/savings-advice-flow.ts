'use server';
/**
 * @fileOverview A flow for generating savings advice based on user's financial data.
 *
 * - getSavingsAdvice - A function that provides personalized savings tips.
 * - SavingsAdviceInput - The input type for the getSavingsAdvice function.
 * - SavingsAdviceOutput - The return type for the getSavingsAdvice function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SavingsGoalSchema = z.object({
    id: z.string(),
    name: z.string(),
    target: z.number(),
    current: z.number(),
    deadline: z.string(),
});

const TransactionSchema = z.object({
    id: z.string(),
    date: z.string(),
    description: z.string(),
    amount: z.number(),
    type: z.enum(['Income', 'Expense']),
    category: z.string(),
});

const SavingsAdviceInputSchema = z.object({
  goal: SavingsGoalSchema.describe("The user's savings goal."),
  transactions: z.array(TransactionSchema).describe("A list of the user's recent transactions."),
});
export type SavingsAdviceInput = z.infer<typeof SavingsAdviceInputSchema>;

const SavingsAdviceOutputSchema = z.object({
  advice: z.string().describe('Personalized advice to help the user reach their savings goal.'),
});
export type SavingsAdviceOutput = z.infer<typeof SavingsAdviceOutputSchema>;

export async function savingsAdvice(input: SavingsAdviceInput): Promise<SavingsAdviceOutput> {
  return savingsAdviceFlow(input);
}

const savingsAdvicePrompt = ai.definePrompt({
  name: 'savingsAdvicePrompt',
  input: { schema: SavingsAdviceInputSchema },
  output: { schema: SavingsAdviceOutputSchema },
  prompt: `You are a helpful financial assistant. Your goal is to provide actionable advice to help a user reach their savings goal.

Analyze the user's savings goal and their recent spending habits to provide 2-3 specific, actionable tips. Be friendly and encouraging.

**Savings Goal:**
- Name: {{goal.name}}
- Target: \${{goal.target}}
- Current Savings: \${{goal.current}}
- Deadline: {{goal.deadline}}

**Recent Transactions (Expenses):**
{{#each transactions}}
- \${{amount}} on {{category}} ({{description}})
{{/each}}

Based on this, generate some personalized savings advice.
`,
});

const savingsAdviceFlow = ai.defineFlow(
  {
    name: 'savingsAdviceFlow',
    inputSchema: SavingsAdviceInputSchema,
    outputSchema: SavingsAdviceOutputSchema,
  },
  async (input) => {
    const { output } = await savingsAdvicePrompt(input);
    return output!;
  }
);
