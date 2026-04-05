"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Transaction, Filters, Role } from "@/types";
import { INITIAL_TRANSACTIONS } from "@/data/mockData";

const DEFAULT_FILTERS: Filters = {
  search: "",
  category: "all",
  type: "all",
  startDate: "",
  endDate: "",
  sortBy: "date",
  sortOrder: "desc",
};

interface FinanceStore {
  transactions: Transaction[];
  filters: Filters;
  role: Role;
  darkMode: boolean;

  // Role actions
  setRole: (role: Role) => void;

  // Transaction actions (admin only)
  addTransaction: (t: Omit<Transaction, "id">) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;

  // Filter actions
  setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  resetFilters: () => void;

  // UI
  toggleDarkMode: () => void;
}

export const useFinanceStore = create<FinanceStore>()(
  persist(
    (set) => ({
      transactions: INITIAL_TRANSACTIONS,
      filters: DEFAULT_FILTERS,
      role: "viewer",
      darkMode: false,

      setRole: (role) => set({ role }),

      addTransaction: (t) =>
        set((state) => ({
          transactions: [
            ...state.transactions,
            { ...t, id: `t${Date.now()}` },
          ],
        })),

      updateTransaction: (id, updates) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      setFilter: (key, value) =>
        set((state) => ({
          filters: { ...state.filters, [key]: value },
        })),

      resetFilters: () => set({ filters: DEFAULT_FILTERS }),

      toggleDarkMode: () =>
        set((state) => ({ darkMode: !state.darkMode })),
    }),
    {
      name: "finance-dashboard-store",
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
      }),
    }
  )
);
