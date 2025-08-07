
'use client';
import {
  ArrowUpCircle,
  BarChart2,
  CandlestickChart,
  CircleDollarSign,
  ClipboardList,
  CreditCard,
  Download,
  LayoutDashboard,
  Lightbulb,
  PiggyBank,
  Settings,
  AlertTriangle,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { useTransactions } from '@/context/transaction-context';
import { getSpendingAnalysis } from '@/lib/actions';
import { type SpendingAnalysisOutput } from '@/ai/flows/spending-analysis-flow';
import React, { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function AnalysisPage() {
  const { transactions } = useTransactions();
  const { toast } = useToast();
  const [analysis, setAnalysis] = useState<SpendingAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      setIsLoading(true);
      const expenseTransactions = transactions.filter(t => t.type === 'Expense');
      if (expenseTransactions.length > 0) {
        const result = await getSpendingAnalysis({ transactions: expenseTransactions });
        if (result.success) {
          setAnalysis(result.analysis);
        } else {
          toast({
            variant: 'destructive',
            title: 'Analysis Error',
            description: result.error,
          });
        }
      } else {
        setAnalysis({
            summary: "No expense data available to analyze.",
            improvementTips: [],
            potentialConcerns: []
        });
      }
      setIsLoading(false);
    };

    fetchAnalysis();
  }, [transactions, toast]);


  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <CircleDollarSign className="h-8 w-8 text-primary" />
            <span className="text-lg font-semibold">FinanceFlow</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/">
                <SidebarMenuButton>
                  <LayoutDashboard />
                  Dashboard
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/expenses">
                <SidebarMenuButton>
                  <CreditCard />
                  Expenses
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/income">
                <SidebarMenuButton>
                  <ArrowUpCircle />
                  Income
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/budget">
                <SidebarMenuButton>
                  <ClipboardList />
                  Budget
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/savings">
                <SidebarMenuButton>
                  <PiggyBank />
                  Savings
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/analysis">
                <SidebarMenuButton isActive>
                  <BarChart2 />
                  Analysis
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/scenarios">
                <SidebarMenuButton>
                  <CandlestickChart />
                  Scenarios
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/export">
                <SidebarMenuButton>
                  <Download />
                  Export
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center justify-between gap-2">
            <SidebarMenu>
              <SidebarMenuItem>
                 <Link href="/settings">
                    <SidebarMenuButton>
                    <Settings />
                    Settings
                    </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
            <ThemeToggle />
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <div className="p-4 md:p-8">
          <div>
            <h1 className="text-2xl font-bold">Spending Analysis</h1>
            <p className="text-muted-foreground">
              AI-powered insights into your spending habits and tips for improvement.
            </p>
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>AI Financial Advisor</CardTitle>
              <CardDescription>
                Here is a summary of your spending and personalized tips.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                 <div className="flex items-center space-x-2 text-muted-foreground py-4">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Analyzing your spending... This may take a moment.</span>
                </div>
              ) : analysis ? (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Spending Summary</h3>
                    <p className="text-muted-foreground">{analysis.summary}</p>
                  </div>
                  
                  {analysis.improvementTips.length > 0 && (
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Improvement Tips</h3>
                        <div className="space-y-4">
                        {analysis.improvementTips.map((tip, index) => (
                            <div key={index} className="flex items-start gap-4 p-4 border rounded-lg">
                                <Lightbulb className="h-6 w-6 text-primary mt-1" />
                                <div>
                                    <p className="font-medium">Tip #{index + 1}</p>
                                    <p className="text-muted-foreground">{tip}</p>
                                </div>
                            </div>
                        ))}
                        </div>
                    </div>
                  )}

                  {analysis.potentialConcerns.length > 0 && (
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Potential Concerns</h3>
                         <Alert variant="destructive">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertTitle>Concern #1</AlertTitle>
                            <AlertDescription>
                                {analysis.potentialConcerns[0]}
                            </AlertDescription>
                        </Alert>
                    </div>
                  )}
                </div>
              ) : (
                <p>No analysis available. Please check back later.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
