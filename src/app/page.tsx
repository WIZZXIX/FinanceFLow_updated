import {
  ArrowDownCircle,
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
  Wallet,
} from 'lucide-react';
import type { Transaction } from '@/lib/types';
import { AddTransactionForm } from '@/components/add-transaction-form';
import { FinancialSummary } from '@/components/financial-summary';
import { ThemeToggle } from '@/components/theme-toggle';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const mockTransactions: Transaction[] = [
  {
    id: '1',
    date: 'August 5th, 2025',
    description: 'Grocery Store',
    amount: 75.6,
    type: 'Expense',
    category: 'Groceries',
  },
  {
    id: '2',
    date: 'August 4th, 2025',
    description: 'Monthly Train Pass',
    amount: 120.0,
    type: 'Expense',
    category: 'Transportation',
  },
  {
    id: '3',
    date: 'August 3rd, 2025',
    description: 'Dinner with friends',
    amount: 54.2,
    type: 'Expense',
    category: 'Dining',
  },
  {
    id: '4',
    date: 'August 2nd, 2025',
    description: 'Netflix Subscription',
    amount: 15.99,
    type: 'Expense',
    category: 'Entertainment',
  },
   {
    id: '5',
    date: 'August 1st, 2025',
    description: 'Electricity Bill',
    amount: 95.5,
    type: 'Expense',
    category: 'Utilities',
  },
  {
    id: '6',
    date: 'August 1st, 2025',
    description: 'Salary',
    amount: 4500.0,
    type: 'Income',
    category: 'Salary',
  },
];

const totalIncome = mockTransactions
  .filter((t) => t.type === 'Income')
  .reduce((acc, t) => acc + t.amount, 0);
const totalExpenses = mockTransactions
  .filter((t) => t.type === 'Expense')
  .reduce((acc, t) => acc + t.amount, 0);
const currentBalance = totalIncome - totalExpenses;

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full flex-col lg:flex-row">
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
                <SidebarMenuButton isActive>
                  <LayoutDashboard />
                  Dashboard
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <CreditCard />
                  Expenses
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <ArrowUpCircle />
                  Income
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <ClipboardList />
                  Budget
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <PiggyBank />
                  Savings
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <BarChart2 />
                  Analysis
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <CandlestickChart />
                  Scenarios
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Download />
                  Export
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <div className="flex items-center justify-between gap-2">
               <SidebarMenu>
                 <SidebarMenuItem>
                    <SidebarMenuButton>
                        <Settings />
                        Settings
                    </SidebarMenuButton>
                 </SidebarMenuItem>
               </SidebarMenu>
              <ThemeToggle />
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <main className="flex-1 p-4 md:p-8">
            <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Total Balance
                  </CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    ${currentBalance.toLocaleString()}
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
                    ${totalIncome.toLocaleString()}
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
                    ${totalExpenses.toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Expenses this month
                  </p>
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
                      {mockTransactions.filter(t => t.type === 'Expense').map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell>
                            <div className="font-medium">
                              {transaction.description}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{transaction.category}</Badge>
                          </TableCell>
                          <TableCell
                            className={`text-right font-medium`}
                          >
                            ${transaction.amount.toLocaleString()}
                          </TableCell>
                          <TableCell>{transaction.date}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
               <div className="flex flex-col gap-4">
                 {/* This will be the financial overview chart, to be added later */}
               </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
