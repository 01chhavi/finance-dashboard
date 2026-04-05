"use client";

import { useFinanceStore } from "@/store/useFinanceStore";
import {
  getCategoryBreakdown,
  getMonthlySummaries,
  formatCurrency,
  CATEGORY_COLORS,
} from "@/utils/formatters";
import { Trophy, TrendingDown, TrendingUp, AlertTriangle, Smile } from "lucide-react";
import clsx from "clsx";

function InsightCard({
  icon: Icon,
  iconColor,
  iconBg,
  label,
  value,
  sub,
  variant = "neutral",
}: {
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  label: string;
  value: string;
  sub?: string;
  variant?: "positive" | "negative" | "neutral";
}) {
  return (
    <div className="card p-5 flex items-start gap-4">
      <div className={clsx("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", iconBg)}>
        <Icon size={18} className={iconColor} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{label}</p>
        <p
          className={clsx(
            "text-lg font-bold mt-0.5 leading-tight",
            variant === "positive" && "text-emerald-600 dark:text-emerald-400",
            variant === "negative" && "text-red-500 dark:text-red-400",
            variant === "neutral" && "text-slate-900 dark:text-white"
          )}
        >
          {value}
        </p>
        {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
      </div>
    </div>
  );
}

export default function InsightCards() {
  const { transactions } = useFinanceStore();

  const breakdown = getCategoryBreakdown(transactions);
  const monthlies = getMonthlySummaries(transactions);
  const topCategory = breakdown[0];
  const lastTwo = monthlies.slice(-2);
  const thisMonth = lastTwo[1];
  const prevMonth = lastTwo[0];

  const expenseDelta =
    prevMonth && thisMonth
      ? ((thisMonth.expenses - prevMonth.expenses) / prevMonth.expenses) * 100
      : null;

  const avgSavings =
    monthlies.length > 0
      ? monthlies.reduce((s, m) => s + (m.income - m.expenses), 0) / monthlies.length
      : 0;

  const highestMonth = monthlies.reduce(
    (best, m) => (m.income - m.expenses > (best?.income ?? 0) - (best?.expenses ?? 0) ? m : best),
    monthlies[0]
  );

  const totalExpenses = breakdown.reduce((s, c) => s + c.amount, 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {topCategory && (
        <InsightCard
          icon={Trophy}
          iconColor="text-amber-600 dark:text-amber-400"
          iconBg="bg-amber-50 dark:bg-amber-900/20"
          label="Top Spending Category"
          value={topCategory.category}
          sub={`${formatCurrency(topCategory.amount)} · ${topCategory.percentage.toFixed(1)}% of expenses`}
        />
      )}

      {expenseDelta !== null && (
        <InsightCard
          icon={expenseDelta > 0 ? TrendingUp : TrendingDown}
          iconColor={expenseDelta > 0 ? "text-red-500" : "text-emerald-600 dark:text-emerald-400"}
          iconBg={expenseDelta > 0 ? "bg-red-50 dark:bg-red-900/20" : "bg-emerald-50 dark:bg-emerald-900/20"}
          label="Expense Trend (vs last month)"
          value={`${expenseDelta > 0 ? "+" : ""}${expenseDelta.toFixed(1)}%`}
          sub={`${thisMonth?.month}: ${formatCurrency(thisMonth?.expenses ?? 0)} vs ${prevMonth?.month}: ${formatCurrency(prevMonth?.expenses ?? 0)}`}
          variant={expenseDelta > 0 ? "negative" : "positive"}
        />
      )}

      {avgSavings !== 0 && (
        <InsightCard
          icon={Smile}
          iconColor={avgSavings >= 0 ? "text-blue-600 dark:text-blue-400" : "text-red-500"}
          iconBg={avgSavings >= 0 ? "bg-blue-50 dark:bg-blue-900/20" : "bg-red-50 dark:bg-red-900/20"}
          label="Avg Monthly Savings"
          value={formatCurrency(Math.abs(avgSavings))}
          sub={avgSavings >= 0 ? "You're saving consistently" : "Spending more than earning"}
          variant={avgSavings >= 0 ? "positive" : "negative"}
        />
      )}

      {highestMonth && (
        <InsightCard
          icon={TrendingUp}
          iconColor="text-violet-600 dark:text-violet-400"
          iconBg="bg-violet-50 dark:bg-violet-900/20"
          label="Best Savings Month"
          value={highestMonth.month}
          sub={`Saved ${formatCurrency(highestMonth.income - highestMonth.expenses)}`}
          variant="positive"
        />
      )}

      {breakdown.length > 0 && (
        <InsightCard
          icon={AlertTriangle}
          iconColor="text-orange-600 dark:text-orange-400"
          iconBg="bg-orange-50 dark:bg-orange-900/20"
          label="Rent as % of Expenses"
          value={
            breakdown.find((b) => b.category === "Rent")
              ? `${breakdown.find((b) => b.category === "Rent")!.percentage.toFixed(1)}%`
              : "No rent data"
          }
          sub={
            breakdown.find((b) => b.category === "Rent")
              ? breakdown.find((b) => b.category === "Rent")!.percentage > 30
                ? "Above 30% threshold — consider reviewing"
                : "Within healthy range"
              : undefined
          }
          variant={
            breakdown.find((b) => b.category === "Rent")?.percentage ?? 0 > 30
              ? "negative"
              : "positive"
          }
        />
      )}

      {totalExpenses > 0 && (
        <InsightCard
          icon={TrendingDown}
          iconColor="text-slate-500 dark:text-slate-400"
          iconBg="bg-slate-100 dark:bg-slate-700"
          label="Total Tracked Expenses"
          value={formatCurrency(totalExpenses)}
          sub={`Across ${transactions.filter((t) => t.type === "expense").length} expense transactions`}
          variant="neutral"
        />
      )}
    </div>
  );
}
