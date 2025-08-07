'use client';

import type { NewSavingsGoal, SavingsGoal } from '@/lib/types';
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useCurrency } from './currency-context';

type SavingsContextType = {
  savingsGoals: SavingsGoal[];
  addSavingsGoal: (goal: NewSavingsGoal) => void;
  addFunds: (goalId: string, amount: number) => void;
  removeSavingsGoal: (goalId: string) => void;
};

const SavingsContext = createContext<SavingsContextType | undefined>(
  undefined
);

const initialGoals: SavingsGoal[] = [
    { id: '1', name: 'New Smartphone', target: 999, current: 350, deadline: '2025-12-01' },
    { id: '2', name: 'Summer Vacation', target: 2500, current: 1200, deadline: '2026-02-01' },
    { id: '3', name: 'Laptop Upgrade', target: 1500, current: 1400, deadline: '2025-09-01' },
];

export function SavingsProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const { formatCurrency } = useCurrency();
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(initialGoals);

  const addSavingsGoal = (goal: NewSavingsGoal) => {
    const newGoal: SavingsGoal = {
      ...goal,
      id: (savingsGoals.length + 1).toString(),
    };
    setSavingsGoals((prev) => [...prev, newGoal]);
    toast({
        title: 'Savings Goal Added!',
        description: `You're now saving for a ${newGoal.name}.`,
    });
  };

  const addFunds = (goalId: string, amount: number) => {
    setSavingsGoals((prev) =>
      prev.map((goal) =>
        goal.id === goalId ? { ...goal, current: goal.current + amount } : goal
      )
    );
     toast({
        title: 'Funds Added!',
        description: `You added ${formatCurrency(amount)} to your goal.`,
    });
  };

  const removeSavingsGoal = (goalId: string) => {
    setSavingsGoals((prev) => prev.filter((goal) => goal.id !== goalId));
     toast({
        title: 'Goal Removed',
        description: 'Your savings goal has been removed.',
        variant: 'destructive'
    });
  };


  return (
    <SavingsContext.Provider value={{ savingsGoals, addSavingsGoal, addFunds, removeSavingsGoal }}>
      {children}
    </SavingsContext.Provider>
  );
}

export function useSavings() {
  const context = useContext(SavingsContext);
  if (context === undefined) {
    throw new Error('useSavings must be used within a SavingsProvider');
  }
  return context;
}
