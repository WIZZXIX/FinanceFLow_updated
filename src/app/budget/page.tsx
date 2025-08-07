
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
  PiggyBank,
  Save,
  Settings,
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
import { useBudget } from '@/context/budget-context';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useCurrency } from '@/context/currency-context';

const expenseCategories = [
  'Groceries',
  'Utilities',
  'Transportation',
  'Entertainment',
  'Dining',
  'Shopping',
  'Travel',
  'Healthcare',
  'Education',
  'Other',
];

export default function BudgetPage() {
  const { budget, setBudgetForCategory } = useBudget();
  const { toast } = useToast();
  const { currency } = useCurrency();

  const handleSave = () => {
    // In a real app, you would persist this data
    toast({
      title: 'Budget Saved',
      description: 'Your monthly budget has been updated.',
    });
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
                <SidebarMenuButton isActive>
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
            <h1 className="text-2xl font-bold">Budget</h1>
            <p className="text-muted-foreground">
              Set your monthly spending limits for each category.
            </p>
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Monthly Budget</CardTitle>
              <CardDescription>
                Define how much you want to spend in each category per month.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {expenseCategories.map((category) => (
                  <div key={category} className="space-y-2">
                    <Label htmlFor={`budget-${category}`}>{category}</Label>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">{currency.symbol}</span>
                      <Input
                        id={`budget-${category}`}
                        type="number"
                        placeholder="Enter amount"
                        value={budget[category] || ''}
                        onChange={(e) =>
                          setBudgetForCategory(
                            category,
                            Number(e.target.value)
                          )
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex justify-end">
                <Button onClick={handleSave}>
                  <Save className="mr-2" />
                  Save Budget
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
