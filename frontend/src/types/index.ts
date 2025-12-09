export interface User {
  id: string;
  email: string;
  name: string | null;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  userId: string;
  color: string;
  icon: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  transactionId: string;
  userId: string;
  amount: number;
  date: string;
  description: string;
  party: string | null;
  type: 'INFLOW' | 'OUTFLOW';
  categoryId: string | null;
  category: {
    id: string;
    name: string;
    color: string;
  } | null;
  createdAt: string;
  updatedAt: string;
}

export interface Summary {
  period: string;
  startDate: string;
  endDate: string;
  totalIncome: number;
  totalSpending: number;
  netFlow: number;
  transactionCount: number;
}

export interface Breakdown {
  period: string;
  type: string;
  breakdown: {
    name: string;
    amount: number;
    color: string;
    count: number;
  }[];
}

export interface Trend {
  months: number;
  trend: {
    month: string;
    income: number;
    spending: number;
    net: number;
  }[];
}

