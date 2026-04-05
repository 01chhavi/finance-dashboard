"use client";

import { useFinanceStore } from "@/store/useFinanceStore";
import { getCategoryBreakdown, formatCurrency, CATEGORY_COLORS } from "@/utils/formatters";

export default function CategoryAnalysis() {
  const { transactions } = useFinanceStore();
  const breakdown = getCategoryBreakdown(transactions);

  if (breakdown.length === 0) {
    return (
      <div className="card p-5 flex items-center justify-center h-40 text-slate-400 text-sm">
        No expense data
      </div>
    );
  }

  return (
    <div className="card p-5">
      <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">
        Category Breakdown
      </h2>
      <div className="flex flex-col gap-3">
        {breakdown.map((item) => (
          <div key={item.category}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-sm shrink-0"
                  style={{ background: CATEGORY_COLORS[item.category] ?? "#94a3b8" }}
                />
                <span className="text-sm text-slate-700 dark:text-slate-200">{item.category}</span>
                <span className="text-xs text-slate-400">({item.count} txns)</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {formatCurrency(item.amount)}
                </span>
                <span className="text-xs text-slate-400 ml-1.5">
                  {item.percentage.toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${item.percentage}%`,
                  background: CATEGORY_COLORS[item.category] ?? "#94a3b8",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
