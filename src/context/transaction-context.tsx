'use client';

import type { NewTransaction, Transaction } from '@/lib/types';
import React, { createContext, useContext, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useCurrency } from './currency-context';
import { format } from 'date-fns';

const initialTransactions: Transaction[] = [
  {
    id: '1',
    date: '2025-08-05',
    description: 'Grocery Store',
    amount: 75.6,
    type: 'Expense',
    category: 'Groceries',
  },
  {
    id: '2',
    date: '2025-08-04',
    description: 'Monthly Train Pass',
    amount: 120.0,
    type: 'Expense',
    category: 'Transportation',
  },
  {
    id: '3',
    date: '2025-08-03',
    description: 'Dinner with friends',
    amount: 54.2,
    type: 'Expense',
    category: 'Dining',
  },
  {
    id: '4',
    date: '2025-08-02',
    description: 'Netflix Subscription',
    amount: 15.99,
    type: 'Expense',
    category: 'Entertainment',
  },
  {
    id: '5',
    date: '2025-08-01',
    description: 'Electricity Bill',
    amount: 95.5,
    type: 'Expense',
    category: 'Utilities',
  },
  {
    id: '6',
    date: '2025-08-06',
    description: 'Monthly Salary',
    amount: 4500.0,
    type: 'Income',
    category: 'Salary',
  },
  {
    id: '7',
    date: '2025-07-22',
    description: 'Salary',
    amount: 4500.0,
    type: 'Income',
    category: 'Salary',
  },
  {
    id: '8',
    date: '2025-07-27',
    description: 'Freelance Project',
    amount: 750.0,
    type: 'Income',
    category: 'Freelance',
  },
];


type TransactionContextType = {
  transactions: Transaction[];
  addTransaction: (transaction: NewTransaction) => void;
};

const TransactionContext = createContext<TransactionContextType | undefined>(
  undefined
);

export function TransactionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { toast } = useToast();
  const { formatCurrency } = useCurrency();
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);

  const addTransaction = (transaction: NewTransaction) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: (transactions.length + 1).toString(),
      date: transaction.date || format(new Date(), 'yyyy-MM-dd'),
    };
    setTransactions((prev) => [newTransaction, ...prev].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    toast({
        title: 'Transaction Added',
        description: `${newTransaction.type} of ${formatCurrency(newTransaction.amount)} logged successfully.`,
    });
  };

  return (
    <TransactionContext.Provider value={{ transactions, addTransaction }}>
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionContext);
  if (context === undefined) {
    throw new Error(
      'useTransactions must be used within a TransactionProvider'
    );
  }
  return context;
}
