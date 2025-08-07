export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'Income' | 'Expense';
  category: string;
};

export type NewTransaction = Omit<Transaction, 'id' | 'date'>;
