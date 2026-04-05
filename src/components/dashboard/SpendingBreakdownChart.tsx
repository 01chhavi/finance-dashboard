"use client";

import { useFinanceStore } from "@/store/useFinanceStore";
import { getCategoryBreakdown, formatCurrency, CATEGORY_COLORS } from "@/utils/formatters";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 shadow-lg text-xs">
      <p className="font-semibold text-slate-700 dark:text-slate-200 mb-1">{d.name}</p>
      <p className="text-slate-500 dark:text-slate-400">
        Amount: <span className="font-medium text-slate-800 dark:text-slate-100">{formatCurrency(d.value)}</span>
      </p>
      <p className="text-slate-500 dark:text-slate-400">
        Share: <span className="font-medium text-slate-800 dark:text-slate-100">{d.payload.percentage.toFixed(1)}%</span>
      </p>
    </div>
  );
}

export default function SpendingBreakdownChart() {
  const { transactions } = useFinanceStore();
  const breakdown = getCategoryBreakdown(transactions).slice(0, 6);

  if (breakdown.length === 0) {
    return (
      <div className="card p-5 flex items-center justify-center h-64 text-slate-400 text-sm">
        No expense data available
      </div>
    );
  }

  return (
    <div className="card p-5">
      <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">
        Spending Breakdown
      </h2>
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={breakdown}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              dataKey="amount"
              nameKey="category"
            >
              {breakdown.map((entry) => (
                <Cell
                  key={entry.category}
                  fill={CATEGORY_COLORS[entry.category] ?? "#94a3b8"}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="flex flex-col gap-2 min-w-0 w-full sm:w-auto">
          {breakdown.map((entry) => (
            <div key={entry.category} className="flex items-center gap-2 text-xs">
              <span
                className="w-2.5 h-2.5 rounded-sm shrink-0"
                style={{ background: CATEGORY_COLORS[entry.category] ?? "#94a3b8" }}
              />
              <span className="text-slate-600 dark:text-slate-300 truncate flex-1">
                {entry.category}
              </span>
              <span className="text-slate-400 shrink-0">
                {entry.percentage.toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
