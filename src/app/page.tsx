
'use client';

import {
  ArrowDownCircle,
  ArrowRight,
  ArrowUpCircle,
  BarChart2,
  CandlestickChart,
  CircleDollarSign,
  ClipboardList,
  CreditCard,
  DollarSign,
  Download,
  LayoutDashboard,
  PiggyBank,
  Settings,
} from 'lucide-react';
import type { Transaction } from '@/lib/types';
import { FinancialOverviewChart } from '@/components/financial-overview-chart';
import { ThemeToggle } from '@/components/theme-toggle';
import { Badge } from '@/components/ui/badge';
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useTransactions } from '@/context/transaction-context';
import Link from 'next/link';
import { useBudget } from '@/context/budget-context';
import { useMemo } from 'react';
import { useCurrency } from '@/context/currency-context';
import { format } from 'date-fns';


export default function DashboardPage() {
  const { transactions } = useTransactions();
  const { budget } = useBudget();
  const { currency, formatCurrency } = useCurrency();

  const totalIncome = transactions
    .filter((t) => t.type === 'Income')
    .reduce((acc, t) => acc + t.amount, 0);
  const totalExpenses = transactions
    .filter((t) => t.type === 'Expense')
    .reduce((acc, t) => acc + t.amount, 0);
  const currentBalance = totalIncome - totalExpenses;

  const chartData = [
    { type: 'Income', value: totalIncome, fill: 'hsl(var(--chart-1))' },
    { type: 'Expenses', value: totalExpenses, fill: 'hsl(var(--chart-2))' },
  ];

  const budgetData = useMemo(() => {
    const expenseByCategory: { [key: string]: number } = {};
    transactions
      .filter((t) => t.type === 'Expense')
      .forEach((t) => {
        if (expenseByCategory[t.category]) {
          expenseByCategory[t.category] += t.amount;
        } else {
          expenseByCategory[t.category] = t.amount;
        }
      });
    
    return Object.keys(budget).map(category => {
      const spent = expenseByCategory[category] || 0;
      const budgetAmount = budget[category] || 0;
      const progress = budgetAmount > 0 ? Math.min(Math.round((spent / budgetAmount) * 100), 100) : 0;
      return {
        category,
        spent,
        budget: budgetAmount,
        progress,
      }
    }).filter(item => item.budget > 0);
  }, [transactions, budget]);

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'PPP');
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
                <SidebarMenuButton isActive>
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
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Balance
                </CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(currentBalance)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Your balance this month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Income
                </CardTitle>
                <ArrowUpCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(totalIncome)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Income this month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Expenses
                </CardTitle>
                <ArrowDownCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(totalExpenses)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Expenses this month
                </p>
              </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Financial Overview</CardTitle>
                  <BarChart2 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <FinancialOverviewChart data={chartData} />
                </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3 mt-8">
            <Card className="xl:col-span-2">
              <CardHeader className="flex flex-row items-center">
                <div className="grid gap-2">
                  <CardTitle>Recent Transactions</CardTitle>
                  <CardDescription>
                    A list of your recent expenses.
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Description</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions
                      .filter((t) => t.type === 'Expense')
                      .map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell>
                            <div className="font-medium">
                              {transaction.description}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">
                              {transaction.category}
                            </Badge>
                          </TableCell>
                          <TableCell className={'text-right font-medium'}>
                            {formatCurrency(transaction.amount)}
                          </TableCell>
                          <TableCell>{formatDate(transaction.date)}</TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-base font-medium">Recent Income</CardTitle>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href="/income">
                        See All <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                </CardHeader>
                <CardContent className="grid gap-4">
                 {transactions.filter(t => t.type === 'Income').slice(0, 3).map(transaction => (
                    <div className="grid grid-cols-3 items-center gap-4" key={transaction.id}>
                        <div className="col-span-2">
                            <p className="font-medium">{transaction.description}</p>
                            <p className="text-sm text-muted-foreground">{formatDate(transaction.date)}</p>
                        </div>
                        <p className="text-right font-medium text-green-500">+{formatCurrency(transaction.amount)}</p>
                    </div>
                 ))}
                </CardContent>
            </Card>
          </div>
           <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Budget Status</CardTitle>
                    <CardDescription>Your spending progress for each category this month.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
                    {budgetData.map(item => (
                        <div key={item.category} className="flex flex-col items-center gap-2">
                            <div className="relative h-24 w-24">
                                <svg className="h-full w-full" width="100" height="100" viewBox="0 0 100 100">
                                    <circle className="text-gray-200 dark:text-gray-700" strokeWidth="10" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                                    <circle className="text-primary" strokeWidth="10" strokeDasharray="282.743338823" strokeDashoffset={282.743338823 - (item.progress / 100) * 282.743338823} strokeLinecap="round" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                                </svg>
                                <span className="absolute inset-0 flex items-center justify-center text-xl font-bold">{item.progress}%</span>
                            </div>
                            <div className="text-center">
                                <p className="font-medium">{item.category}</p>
                                <p className="text-sm text-muted-foreground">{formatCurrency(item.spent)} / {formatCurrency(item.budget)}</p>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
