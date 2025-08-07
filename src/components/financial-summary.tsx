'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { Loader2 } from 'lucide-react';
import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { generateSummary } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  income: z.coerce.number().positive(),
  expenses: z.coerce.number().nonnegative(),
  startDate: z.string(),
  endDate: z.string(),
});

type FinancialSummaryProps = {
  initialIncome: number;
  initialExpenses: number;
};

export function FinancialSummary({
  initialIncome,
  initialExpenses,
}: FinancialSummaryProps) {
  const { toast } = useToast();
  const [summary, setSummary] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const today = new Date();
  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      income: initialIncome,
      expenses: initialExpenses,
      startDate: format(firstDayOfMonth, 'yyyy-MM-dd'),
      endDate: format(today, 'yyyy-MM-dd'),
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSummary('');
    const result = await generateSummary({
      ...values,
      additionalContext: 'Be encouraging and friendly.',
    });
    setIsLoading(false);

    if (result.success) {
      setSummary(result.summary);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  }

  return (
    <div className="pt-4">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="income"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Total Income (₹)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="expenses"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Total Expenses (₹)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormDescription>
            Generate a summary for the current month's activities.
          </FormDescription>
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Summary
          </Button>
        </form>
      </Form>

      {(isLoading || summary) && (
        <Card className="mt-4">
          <CardHeader>
            <CardTitle>Your Financial Summary</CardTitle>
            <CardDescription>Powered by AI</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Generating your summary...</span>
              </div>
            ) : (
              <p className="text-sm whitespace-pre-wrap">{summary}</p>
            )}
          </CardContent>
           {summary && !isLoading && (
            <CardFooter>
                <p className="text-xs text-muted-foreground">This is an AI-generated summary and may not be 100% accurate.</p>
            </CardFooter>
           )}
        </Card>
      )}
    </div>
  );
}
