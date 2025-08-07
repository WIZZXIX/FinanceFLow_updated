'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Budget = {
  [category: string]: number;
};

type BudgetContextType = {
  budget: Budget;
  setBudgetForCategory: (category: string, amount: number) => void;
};

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export function BudgetProvider({ children }: { children: ReactNode }) {
  const [budget, setBudget] = useState<Budget>({
    Groceries: 400,
    Transportation: 200,
    Dining: 150,
    Entertainment: 100,
    Utilities: 250,
    Shopping: 150,
    Travel: 500,
    Healthcare: 100,
    Education: 50,
    Other: 100,
  });

  const setBudgetForCategory = (category: string, amount: number) => {
    setBudget((prevBudget) => ({
      ...prevBudget,
      [category]: amount,
    }));
  };

  return (
    <BudgetContext.Provider value={{ budget, setBudgetForCategory }}>
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudget() {
  const context = useContext(BudgetContext);
  if (context === undefined) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return context;
}
