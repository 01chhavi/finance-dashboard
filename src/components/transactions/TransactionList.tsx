"use client";

import { useState } from "react";
import { useFinanceStore } from "@/store/useFinanceStore";
import { applyFilters, formatCurrency, formatDate, CATEGORY_COLORS } from "@/utils/formatters";
import { Transaction } from "@/types";
import { Pencil, Trash2, Plus, Download } from "lucide-react";
import TransactionForm from "./TransactionForm";
import clsx from "clsx";

function exportCSV(transactions: Transaction[]) {
  const header = "Date,Description,Category,Type,Amount,Merchant\n";
  const rows = transactions
    .map(
      (t) =>
        `${t.date},"${t.description}",${t.category},${t.type},${t.amount},"${t.merchant ?? ""}"`
    )
    .join("\n");
  const blob = new Blob([header + rows], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "transactions.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function TransactionList() {
  const { transactions, filters, role, deleteTransaction } = useFinanceStore();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Transaction | undefined>();

  const filtered = applyFilters(transactions, filters);
  const isAdmin = role === "admin";

  function handleEdit(t: Transaction) {
    setEditing(t);
    setShowForm(true);
  }

  function handleClose() {
    setShowForm(false);
    setEditing(undefined);
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{filtered.length}</span> of{" "}
          <span className="font-semibold text-slate-700 dark:text-slate-200">{transactions.length}</span> transactions
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => exportCSV(filtered)}
            className="btn-secondary"
            title="Export CSV"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Export</span>
          </button>
          {isAdmin && (
            <button onClick={() => setShowForm(true)} className="btn-primary">
              <Plus size={14} />
              Add
            </button>
          )}
        </div>
      </div>

      {/* Table — desktop */}
      <div className="card overflow-hidden hidden md:block">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <p className="text-sm font-medium">No transactions found</p>
            <p className="text-xs mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-700/50 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Description</th>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-right">Amount</th>
                {isAdmin && <th className="px-4 py-3 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {formatDate(t.date)}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-800 dark:text-slate-100">{t.description}</p>
                    {t.merchant && (
                      <p className="text-xs text-slate-400">{t.merchant}</p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{
                        background: `${CATEGORY_COLORS[t.category] ?? "#94a3b8"}22`,
                        color: CATEGORY_COLORS[t.category] ?? "#94a3b8",
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: CATEGORY_COLORS[t.category] ?? "#94a3b8" }}
                      />
                      {t.category}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={clsx(
                        t.type === "income" ? "badge-income" : "badge-expense"
                      )}
                    >
                      {t.type}
                    </span>
                  </td>
                  <td
                    className={clsx(
                      "px-4 py-3 text-right font-semibold",
                      t.type === "income"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-500 dark:text-red-400"
                    )}
                  >
                    {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                  </td>
                  {isAdmin && (
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleEdit(t)}
                          className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-blue-500 transition-colors"
                          title="Edit"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => deleteTransaction(t.id)}
                          className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Cards — mobile */}
      <div className="flex flex-col gap-3 md:hidden">
        {filtered.length === 0 ? (
          <div className="card flex flex-col items-center justify-center py-12 text-slate-400">
            <p className="text-sm font-medium">No transactions found</p>
            <p className="text-xs mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          filtered.map((t) => (
            <div key={t.id} className="card p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                    {t.description}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {t.merchant && `${t.merchant} · `}{formatDate(t.date)}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span
                      className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{
                        background: `${CATEGORY_COLORS[t.category] ?? "#94a3b8"}22`,
                        color: CATEGORY_COLORS[t.category] ?? "#94a3b8",
                      }}
                    >
                      {t.category}
                    </span>
                    <span className={clsx(t.type === "income" ? "badge-income" : "badge-expense")}>
                      {t.type}
                    </span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p
                    className={clsx(
                      "text-sm font-bold",
                      t.type === "income"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-500 dark:text-red-400"
                    )}
                  >
                    {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                  </p>
                  {isAdmin && (
                    <div className="flex items-center justify-end gap-1 mt-2">
                      <button
                        onClick={() => handleEdit(t)}
                        className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-blue-500"
                      >
                        <Pencil size={12} />
                      </button>
                      <button
                        onClick={() => deleteTransaction(t.id)}
                        className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showForm && <TransactionForm editing={editing} onClose={handleClose} />}
    </div>
  );
}
