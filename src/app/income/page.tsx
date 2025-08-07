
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
  PlusCircle,
  Settings,
} from 'lucide-react';
import Link from 'next/link';
import { useMemo } from 'react';
import { AddTransactionForm } from '@/components/add-transaction-form';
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useTransactions } from '@/context/transaction-context';
import type { Transaction } from '@/lib/types';
import { useCurrency } from '@/context/currency-context';
import { format } from 'date-fns';


export default function IncomePage() {
  const { transactions } = useTransactions();
  const { formatCurrency } = useCurrency();

  const incomeByMonth = useMemo(() => {
    const grouped: { [key: string]: Transaction[] } = {};
    transactions
      .filter((t) => t.type === 'Income')
      .forEach((t) => {
        const month = format(new Date(t.date), 'MMMM yyyy');
        if (!grouped[month]) {
          grouped[month] = [];
        }
        grouped[month].push(t);
      });
    return grouped;
  }, [transactions]);

  const monthTotals = useMemo(() => {
    const totals: { [key: string]: number } = {};
    Object.keys(incomeByMonth).forEach(month => {
      totals[month] = incomeByMonth[month].reduce((acc, t) => acc + t.amount, 0);
    });
    return totals;
  }, [incomeByMonth]);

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
                <SidebarMenuButton isActive>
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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Income</h1>
              <p className="text-muted-foreground">
                Track and manage your income sources.
              </p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button>
                  <PlusCircle className="mr-2" />
                  Add Income
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Add New Income</DialogTitle>
                  <CardDescription>Enter the details of your income here. Click save when you're done.</CardDescription>
                </DialogHeader>
                <AddTransactionForm type="Income" />
              </DialogContent>
            </Dialog>
          </div>
          <div className="mt-8 space-y-8">
            {Object.keys(incomeByMonth).sort((a, b) => new Date(b).getTime() - new Date(a).getTime()).map(month => (
              <Card key={month}>
                <CardHeader>
                  <CardTitle>{month}</CardTitle>
                  <CardDescription>A list of your income for {month}.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Description</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {incomeByMonth[month].map(transaction => (
                        <TableRow key={transaction.id}>
                          <TableCell className="font-medium">{transaction.description}</TableCell>
                          <TableCell>{formatDate(transaction.date)}</TableCell>
                          <TableCell className="text-right text-green-500 font-medium">+{formatCurrency(transaction.amount)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <div className="text-right font-bold mt-4">
                    Monthly Total: +{formatCurrency(monthTotals[month])}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
