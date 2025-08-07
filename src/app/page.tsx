import {
  ArrowDownCircle,
  ArrowUpCircle,
  DollarSign,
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
    date: '2024-07-25',
    description: 'Salary',
    amount: 50000,
    type: 'Income',
    category: 'Salary',
  },
  {
    id: '2',
    date: '2024-07-25',
    description: 'Rent',
    amount: 15000,
    type: 'Expense',
    category: 'Rent',
  },
  {
    id: '3',
    date: '2024-07-24',
    description: 'Groceries',
    amount: 3500,
    type: 'Expense',
    category: 'Food',
  },
  {
    id: '4',
    date: '2024-07-23',
    description: 'Freelance Project',
    amount: 8000,
    type: 'Income',
    category: 'Freelance',
  },
  {
    id: '5',
    date: '2024-07-22',
    description: 'Dinner Out',
    amount: 1200,
    type: 'Expense',
    category: 'Food',
  },
  {
    id: '6',
    date: '2024-07-21',
    description: 'Utilities Bill',
    amount: 2500,
    type: 'Expense',
    category: 'Utilities',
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
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6 z-10">
        <nav className="flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6 w-full">
          <a
            href="#"
            className="flex items-center gap-2 text-lg font-semibold md:text-base"
          >
            <DollarSign className="h-6 w-6 text-primary" />
            <span className="font-headline">FinanceFlow Simplified</span>
          </a>
        </nav>
        <div className="flex items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
          <ThemeToggle />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Current Balance
              </CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ₹{currentBalance.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Your available funds
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Income</CardTitle>
              <ArrowUpCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ₹{totalIncome.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                This month's earnings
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
                ₹{totalExpenses.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                This month's spending
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader className="flex flex-row items-center">
              <div className="grid gap-2">
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>
                  A list of your recent income and expenses.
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
                  {mockTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>
                        <div className="font-medium">{transaction.description}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{transaction.category}</Badge>
                      </TableCell>
                      <TableCell
                        className={`text-right font-medium ${
                          transaction.type === 'Income'
                            ? 'text-green-500'
                            : 'text-red-500'
                        }`}
                      >
                        {transaction.type === 'Income' ? '+' : '-'}₹
                        {transaction.amount.toLocaleString()}
                      </TableCell>
                      <TableCell>{transaction.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="add-transaction">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="add-transaction">
                      Add Transaction
                    </TabsTrigger>
                    <TabsTrigger value="ai-summary">AI Summary</TabsTrigger>
                  </TabsList>
                  <TabsContent value="add-transaction">
                    <AddTransactionForm />
                  </TabsContent>
                  <TabsContent value="ai-summary">
                    <FinancialSummary
                      initialIncome={totalIncome}
                      initialExpenses={totalExpenses}
                    />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Monthly Budget</CardTitle>
                <CardDescription>Set and track your monthly spending limit.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <Label htmlFor="budget" className="whitespace-nowrap">Set Budget</Label>
                  <Input id="budget" type="number" defaultValue="50000" />
                </div>
                 <div>
                    <Label className="text-sm text-muted-foreground">Spending Progress</Label>
                    <Progress value={(totalExpenses / 50000) * 100} className="mt-2" />
                 </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
