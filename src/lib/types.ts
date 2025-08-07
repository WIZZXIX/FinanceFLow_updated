export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'Income' | 'Expense';
  category: string;
};

export type NewTransaction = Omit<Transaction, 'id'>;

export type SavingsGoal = {
    id: string;
    name: string;
    target: number;
    current: number;
    deadline: string;
};

export type NewSavingsGoal = Omit<SavingsGoal, 'id'>;
