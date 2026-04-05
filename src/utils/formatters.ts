import { format, parseISO } from "date-fns";
import {
  Transaction,
  Filters,
  MonthlySummary,
  CategoryBreakdown,
  Category,
} from "@/types";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return format(parseISO(dateStr), "MMM dd, yyyy");
}

export function formatMonthYear(dateStr: string): string {
  return format(parseISO(dateStr), "MMM yyyy");
}

export function getMonthKey(dateStr: string): string {
  return format(parseISO(dateStr), "yyyy-MM");
}

export function applyFilters(
  transactions: Transaction[],
  filters: Filters
): Transaction[] {
  let result = [...transactions];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        (t.merchant?.toLowerCase().includes(q) ?? false)
    );
  }

  if (filters.category !== "all") {
    result = result.filter((t) => t.category === filters.category);
  }

  if (filters.type !== "all") {
    result = result.filter((t) => t.type === filters.type);
  }

  if (filters.startDate) {
    result = result.filter((t) => t.date >= filters.startDate);
  }

  if (filters.endDate) {
    result = result.filter((t) => t.date <= filters.endDate);
  }

  result.sort((a, b) => {
    let comparison = 0;
    if (filters.sortBy === "date") {
      comparison = a.date.localeCompare(b.date);
    } else if (filters.sortBy === "amount") {
      comparison = a.amount - b.amount;
    } else if (filters.sortBy === "category") {
      comparison = a.category.localeCompare(b.category);
    }
    return filters.sortOrder === "asc" ? comparison : -comparison;
  });

  return result;
}

export function getMonthlySummaries(
  transactions: Transaction[]
): MonthlySummary[] {
  const map = new Map<string, { income: number; expenses: number }>();

  transactions.forEach((t) => {
    const key = getMonthKey(t.date);
    const existing = map.get(key) ?? { income: 0, expenses: 0 };
    if (t.type === "income") existing.income += t.amount;
    else existing.expenses += t.amount;
    map.set(key, existing);
  });

  const sorted = Array.from(map.entries()).sort(([a], [b]) =>
    a.localeCompare(b)
  );

  let runningBalance = 0;
  return sorted.map(([key, { income, expenses }]) => {
    runningBalance += income - expenses;
    return {
      month: format(parseISO(`${key}-01`), "MMM yy"),
      income,
      expenses,
      balance: runningBalance,
    };
  });
}

export function getCategoryBreakdown(
  transactions: Transaction[]
): CategoryBreakdown[] {
  const expenses = transactions.filter((t) => t.type === "expense");
  const total = expenses.reduce((sum, t) => sum + t.amount, 0);

  const map = new Map<Category, { amount: number; count: number }>();
  expenses.forEach((t) => {
    const existing = map.get(t.category) ?? { amount: 0, count: 0 };
    existing.amount += t.amount;
    existing.count += 1;
    map.set(t.category, existing);
  });

  return Array.from(map.entries())
    .map(([category, { amount, count }]) => ({
      category,
      amount,
      count,
      percentage: total > 0 ? (amount / total) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function getTotalBalance(transactions: Transaction[]): number {
  return transactions.reduce(
    (sum, t) => (t.type === "income" ? sum + t.amount : sum - t.amount),
    0
  );
}

export function getCurrentMonthStats(transactions: Transaction[]): {
  income: number;
  expenses: number;
  savingsRate: number;
} {
  const now = new Date();
  const currentMonth = format(now, "yyyy-MM");
  const monthTx = transactions.filter((t) =>
    t.date.startsWith(currentMonth)
  );
  const income = monthTx
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = monthTx
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;
  return { income, expenses, savingsRate };
}

export function getPreviousMonthStats(transactions: Transaction[]): {
  income: number;
  expenses: number;
} {
  const now = new Date();
  const prevMonth = format(
    new Date(now.getFullYear(), now.getMonth() - 1, 1),
    "yyyy-MM"
  );
  const monthTx = transactions.filter((t) => t.date.startsWith(prevMonth));
  const income = monthTx
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = monthTx
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  return { income, expenses };
}

export const CATEGORY_COLORS: Record<string, string> = {
  "Food & Dining": "#f97316",
  Transport: "#6366f1",
  Shopping: "#ec4899",
  Entertainment: "#8b5cf6",
  Healthcare: "#14b8a6",
  Utilities: "#64748b",
  Rent: "#ef4444",
  Education: "#0ea5e9",
  Subscriptions: "#a855f7",
  Other: "#94a3b8",
  Salary: "#10b981",
  Freelance: "#22c55e",
  "Investment Returns": "#84cc16",
  Bonus: "#f59e0b",
  "Other Income": "#6ee7b7",
};

export const ALL_CATEGORIES: string[] = [
  "Food & Dining",
  "Transport",
  "Shopping",
  "Entertainment",
  "Healthcare",
  "Utilities",
  "Rent",
  "Education",
  "Subscriptions",
  "Other",
  "Salary",
  "Freelance",
  "Investment Returns",
  "Bonus",
  "Other Income",
];
