'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogFooter
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useSavings } from '@/context/savings-context';
import type { SavingsGoal, Transaction } from '@/lib/types';
import { Target, MinusCircle, Plus, BotMessageSquare, Calendar, Loader2 } from 'lucide-react';
import { differenceInDays, format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { useTransactions } from '@/context/transaction-context';
import { getSavingsAdvice } from '@/lib/actions';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { useCurrency } from '@/context/currency-context';

export function SavingsGoalCard({ goal }: { goal: SavingsGoal }) {
  const { addFunds, removeSavingsGoal } = useSavings();
  const { transactions } = useTransactions();
  const { toast } = useToast();
  const { currency, formatCurrency } = useCurrency();
  const [amountToAdd, setAmountToAdd] = useState(0);
  const [advice, setAdvice] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const progress = Math.min(Math.round((goal.current / goal.target) * 100), 100);
  const daysLeft = differenceInDays(new Date(goal.deadline), new Date());

  const handleAddFunds = () => {
    if (amountToAdd > 0) {
      addFunds(goal.id, amountToAdd);
      setAmountToAdd(0);
    }
  };

  const handleGetAdvice = async () => {
    setIsLoading(true);
    setAdvice('');
    const result = await getSavingsAdvice({
      goal,
      transactions: transactions.filter(t => t.type === 'Expense').slice(0, 20), // use recent 20 expenses
    });
    setIsLoading(false);
    if(result.success) {
        setAdvice(result.advice);
    } else {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: result.error,
        });
    }
  };


  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="text-primary" />
            <CardTitle className="text-lg font-semibold">{goal.name}</CardTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={() => removeSavingsGoal(goal.id)}>
            <MinusCircle className="h-5 w-5 text-destructive" />
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">Target: {formatCurrency(goal.target)}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium">Progress</span>
                <span className="text-sm font-medium text-muted-foreground">{formatCurrency(goal.current)}</span>
            </div>
            <Progress value={progress} />
            <div className="flex justify-between items-center mt-1">
                <span className="text-xs text-muted-foreground flex items-center gap-1"><Calendar size={14} /> {daysLeft} days left</span>
                <span className="text-xs font-semibold text-primary">{progress}%</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full">
                  <Plus className="mr-2" /> Add Funds
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Funds to {goal.name}</DialogTitle>
                </DialogHeader>
                <div className="py-4">
                  <Label htmlFor="amount">Amount ({currency.symbol})</Label>
                  <Input
                    id="amount"
                    type="number"
                    value={amountToAdd || ''}
                    onChange={(e) => setAmountToAdd(Number(e.target.value))}
                    placeholder="Enter amount to add"
                  />
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button onClick={handleAddFunds}>Add Funds</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="outline" className="w-full" onClick={handleGetAdvice}>
                        <BotMessageSquare className="mr-2" /> Get AI Advice
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>AI Savings Advice for {goal.name}</DialogTitle>
                    </DialogHeader>
                     {isLoading ? (
                        <div className="flex items-center space-x-2 text-muted-foreground py-4">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Analyzing your spending and generating advice...</span>
                        </div>
                        ) : (
                        <Alert className="mt-4">
                            <BotMessageSquare className="h-4 w-4" />
                            <AlertTitle>Your AI-powered Tips</AlertTitle>
                            <AlertDescription className="whitespace-pre-wrap">{advice}</AlertDescription>
                        </Alert>
                    )}
                </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
