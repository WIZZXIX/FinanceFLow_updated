
'use client';
import {
  AlertTriangle,
  ArrowUpCircle,
  BarChart2,
  BotMessageSquare,
  CandlestickChart,
  CircleDollarSign,
  ClipboardList,
  CreditCard,
  Download,
  LayoutDashboard,
  Lightbulb,
  Loader2,
  PiggyBank,
  Settings,
  Wand,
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
import { Textarea } from '@/components/ui/textarea';
import { useTransactions } from '@/context/transaction-context';
import { useBudget } from '@/context/budget-context';
import { useSavings } from '@/context/savings-context';
import { analyzeFinancialScenario } from '@/lib/actions';
import { useState } from 'react';
import type { FinancialScenarioOutput } from '@/ai/flows/financial-scenario-flow';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ScenariosPage() {
  const { transactions } = useTransactions();
  const { budget } = useBudget();
  const { savingsGoals } = useSavings();
  const { toast } = useToast();

  const [scenario, setScenario] = useState('');
  const [result, setResult] = useState<FinancialScenarioOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleRunScenario = async () => {
    if (!scenario) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a scenario to analyze.',
      });
      return;
    }
    setIsLoading(true);
    setResult(null);

    const response = await analyzeFinancialScenario({
      scenario,
      transactions,
      budget,
      savingsGoals,
    });

    setIsLoading(false);
    if (response.success) {
      setResult(response.analysis);
    } else {
      toast({
        variant: 'destructive',
        title: 'Analysis Error',
        description: response.error,
      });
    }
  };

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
                <SidebarMenuButton>
                  <BarChart2 />
                  Analysis
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/scenarios">
                <SidebarMenuButton isActive>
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
            <h1 className="text-2xl font-bold">Financial Scenarios</h1>
            <p className="text-muted-foreground">
              Ask "what if" questions to see the potential impact on your
              finances.
            </p>
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Run a New Scenario</CardTitle>
              <CardDescription>
                Describe a change you're considering, and our AI will project
                the outcome.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <Label htmlFor="scenario">Your "What If" Scenario</Label>
                <Textarea
                  id="scenario"
                  value={scenario}
                  onChange={(e) => setScenario(e.target.value)}
                  placeholder="e.g., 'What if I reduce my dining out budget by $150 per month and put that towards my vacation goal?'"
                  className="min-h-[100px]"
                />
                <div className="flex justify-end">
                  <Button onClick={handleRunScenario} disabled={isLoading}>
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Wand className="mr-2 h-4 w-4" />
                    )}
                    Run Scenario
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {isLoading && (
             <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Analyzing Scenario...</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center space-x-2 text-muted-foreground py-4">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Our AI is crunching the numbers. This may take a moment.</span>
                </CardContent>
             </Card>
          )}

          {result && (
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Scenario Projection</CardTitle>
                    <CardDescription>Here is the AI-powered analysis of your scenario.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><BotMessageSquare className="text-primary"/> Outcome Projection</h3>
                        <p className="text-muted-foreground whitespace-pre-wrap">{result.projection}</p>
                    </div>

                    {result.recommendations.length > 0 && (
                        <div>
                            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2"><Lightbulb className="text-primary"/> Recommendations</h3>
                             <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                {result.recommendations.map((rec, index) => (
                                    <li key={index}>{rec}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {result.potentialRisks.length > 0 && (
                         <div>
                            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2"><AlertTriangle className="text-destructive"/> Potential Risks</h3>
                            <Alert variant="destructive">
                                <AlertDescription>
                                     <ul className="list-disc pl-5 space-y-2">
                                        {result.potentialRisks.map((risk, index) => (
                                            <li key={index}>{risk}</li>
                                        ))}
                                    </ul>
                                </AlertDescription>
                            </Alert>
                        </div>
                    )}
                </CardContent>
            </Card>
          )}

        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

// Add a Label component since it's used in the form
const Label = ({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) => (
    <label htmlFor={htmlFor} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
        {children}
    </label>
);
