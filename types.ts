
export enum Tab {
  Home = 'HOME',
  Expenses = 'EXPENSES',
  Loans = 'LOANS',
}

export interface Transaction {
  id: string;
  date: string;
  name: string;
  hours?: number;
  amount: number;
  status: 'Paid' | 'Pending';
  optional?: string;
}

export interface Expense {
  id: string;
  date: string;
  description: string;
  amount: number;
}

export interface Loan {
  id: string;
  name: string;
  totalAmount: number;
  amountPaid: number;
  nextPaymentDate: string;
}

export interface StatementEntry {
    // FIX: Add id property to conform to DataTable's generic constraint.
    id: string;
    date: string;
    name: string;
    type: 'Revenue' | 'Expense' | 'Loan Paid';
    hours?: number;
    amount: number;
    status: 'Paid' | 'Pending' | 'N/A';
    optional?: string;
}