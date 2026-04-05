export type Role = "admin" | "viewer";
export type TransactionType = "income" | "expense";

export type ExpenseCategory =
  | "Food & Dining"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Healthcare"
  | "Utilities"
  | "Rent"
  | "Education"
  | "Subscriptions"
  | "Other";

export type IncomeCategory =
  | "Salary"
  | "Freelance"
  | "Investment Returns"
  | "Bonus"
  | "Other Income";

export type Category = ExpenseCategory | IncomeCategory;

export interface Transaction {
  id: string;
  date: string; // ISO date string YYYY-MM-DD
  amount: number;
  category: Category;
  type: TransactionType;
  description: string;
  merchant?: string;
}

export interface Filters {
  search: string;
  category: Category | "all";
  type: TransactionType | "all";
  startDate: string;
  endDate: string;
  sortBy: "date" | "amount" | "category";
  sortOrder: "asc" | "desc";
}

export interface MonthlySummary {
  month: string; // "Oct 2025"
  income: number;
  expenses: number;
  balance: number;
}

export interface CategoryBreakdown {
  category: Category;
  amount: number;
  percentage: number;
  count: number;
}
