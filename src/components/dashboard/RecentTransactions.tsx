"use client";

import { useFinanceStore } from "@/store/useFinanceStore";
import { formatCurrency, formatDate, CATEGORY_COLORS } from "@/utils/formatters";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import clsx from "clsx";

export default function RecentTransactions() {
  const { transactions } = useFinanceStore();
  const recent = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Recent Transactions
        </h2>
        <Link
          href="/transactions"
          className="text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
        >
          View all <ArrowRight size={12} />
        </Link>
      </div>

      {recent.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-8">No transactions yet</p>
      ) : (
        <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-700">
          {recent.map((t) => (
            <div key={t.id} className="flex items-center gap-3 py-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{
                  background: `${CATEGORY_COLORS[t.category] ?? "#94a3b8"}22`,
                }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: CATEGORY_COLORS[t.category] ?? "#94a3b8" }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                  {t.description}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  {t.category} · {formatDate(t.date)}
                </p>
              </div>
              <span
                className={clsx(
                  "text-sm font-semibold shrink-0",
                  t.type === "income"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-red-500 dark:text-red-400"
                )}
              >
                {t.type === "income" ? "+" : "-"}
                {formatCurrency(t.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
