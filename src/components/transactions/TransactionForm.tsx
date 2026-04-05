"use client";

import { useState } from "react";
import { useFinanceStore } from "@/store/useFinanceStore";
import { Transaction, TransactionType, Category } from "@/types";
import { ALL_CATEGORIES } from "@/utils/formatters";
import { X } from "lucide-react";

interface Props {
  editing?: Transaction;
  onClose: () => void;
}

const EXPENSE_CATS = [
  "Food & Dining", "Transport", "Shopping", "Entertainment",
  "Healthcare", "Utilities", "Rent", "Education", "Subscriptions", "Other",
];
const INCOME_CATS = ["Salary", "Freelance", "Investment Returns", "Bonus", "Other Income"];

export default function TransactionForm({ editing, onClose }: Props) {
  const { addTransaction, updateTransaction } = useFinanceStore();

  const [form, setForm] = useState({
    date: editing?.date ?? new Date().toISOString().split("T")[0],
    amount: editing?.amount.toString() ?? "",
    type: editing?.type ?? ("expense" as TransactionType),
    category: editing?.category ?? ("Food & Dining" as Category),
    description: editing?.description ?? "",
    merchant: editing?.merchant ?? "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const cats = form.type === "income" ? INCOME_CATS : EXPENSE_CATS;

  function validate() {
    const e: Record<string, string> = {};
    if (!form.date) e.date = "Date required";
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      e.amount = "Valid amount required";
    if (!form.description.trim()) e.description = "Description required";
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const data = {
      date: form.date,
      amount: parseFloat(form.amount),
      type: form.type,
      category: form.category as Category,
      description: form.description.trim(),
      merchant: form.merchant.trim() || undefined,
    };

    if (editing) {
      updateTransaction(editing.id, data);
    } else {
      addTransaction(data);
    }
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="card w-full max-w-md p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-slate-800 dark:text-slate-100">
            {editing ? "Edit Transaction" : "Add Transaction"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Type toggle */}
          <div className="flex rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
            {(["expense", "income"] as TransactionType[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setForm((f) => ({
                    ...f,
                    type: t,
                    category: (t === "income" ? "Salary" : "Food & Dining") as Category,
                  }));
                }}
                className={`flex-1 py-2 text-sm font-medium capitalize transition-colors ${
                  form.type === t
                    ? t === "income"
                      ? "bg-emerald-600 text-white"
                      : "bg-red-500 text-white"
                    : "bg-slate-50 dark:bg-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Date
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                className={`input ${errors.date ? "border-red-400" : ""}`}
              />
              {errors.date && <p className="text-xs text-red-500 mt-0.5">{errors.date}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Amount ($)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={form.amount}
                onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                className={`input ${errors.amount ? "border-red-400" : ""}`}
              />
              {errors.amount && <p className="text-xs text-red-500 mt-0.5">{errors.amount}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as Category }))}
              className="input"
            >
              {cats.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Description
            </label>
            <input
              type="text"
              placeholder="What was this for?"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className={`input ${errors.description ? "border-red-400" : ""}`}
            />
            {errors.description && <p className="text-xs text-red-500 mt-0.5">{errors.description}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Merchant / Source{" "}
              <span className="text-slate-300 dark:text-slate-600">(optional)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Amazon, Employer"
              value={form.merchant}
              onChange={(e) => setForm((f) => ({ ...f, merchant: e.target.value }))}
              className="input"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <button type="button" onClick={onClose} className="btn-secondary flex-1 justify-center">
              Cancel
            </button>
            <button type="submit" className="btn-primary flex-1 justify-center">
              {editing ? "Save Changes" : "Add Transaction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
