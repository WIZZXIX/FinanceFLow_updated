
'use client';
import {
  ArrowUpCircle,
  BarChart2,
  CandlestickChart,
  CircleDollarSign,
  ClipboardList,
  Copy,
  CreditCard,
  Download,
  LayoutDashboard,
  PiggyBank,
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
import { useTransactions } from '@/context/transaction-context';
import { useMemo } from 'react';
import type { Transaction } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

function convertToCSV(data: Transaction[]) {
  if (data.length === 0) {
    return 'No data to export.';
  }
  const headers = 'ID,Description,Amount,Category,Date';
  const rows = data.map(
    (t) => `${t.id},"${t.description}",${t.amount},${t.category},${format(new Date(t.date), 'yyyy-MM-dd')}`
  );
  return [headers, ...rows].join('\n');
}

export default function ExportPage() {
  const { transactions } = useTransactions();
  const { toast } = useToast();

  const expensesCSV = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'Expense');
    return convertToCSV(expenses);
  }, [transactions]);

  const incomeCSV = useMemo(() => {
    const income = transactions.filter((t) => t.type === 'Income');
    return convertToCSV(income);
  }, [transactions]);

  const handleCopy = (csv: string, type: string) => {
    navigator.clipboard.writeText(csv);
    toast({
      title: `${type} CSV Copied`,
      description: `Your ${type.toLowerCase()} data has been copied to the clipboard.`,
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
                <SidebarMenuButton isActive>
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
            <h1 className="text-2xl font-bold">Export Data</h1>
            <p className="text-muted-foreground">
              Export your financial data to a CSV format to use in other
              applications.
            </p>
          </div>
          <div className="mt-8 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Expenses Data</CardTitle>
                <CardDescription>
                  Your expenses data in CSV format. You can copy this and paste
                  it into a spreadsheet.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="w-full bg-muted p-4 rounded-md font-mono text-sm overflow-x-auto">
                  <pre>
                    <code>{expensesCSV}</code>
                  </pre>
                </div>
                <Button
                  className="mt-4"
                  onClick={() => handleCopy(expensesCSV, 'Expenses')}
                >
                  <Copy className="mr-2" />
                  Copy Expenses CSV
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Income Data</CardTitle>
                <CardDescription>
                  Your income data in CSV format. You can copy this and paste it
                  into a spreadsheet.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="w-full bg-muted p-4 rounded-md font-mono text-sm overflow-x-auto">
                  <pre>
                    <code>{incomeCSV}</code>
                  </pre>
                </div>
                <Button
                  className="mt-4"
                  onClick={() => handleCopy(incomeCSV, 'Income')}
                >
                  <Copy className="mr-2" />
                  Copy Income CSV
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
