"use client";

import { useFinanceStore } from "@/store/useFinanceStore";
import {
  getTotalBalance,
  getCurrentMonthStats,
  getPreviousMonthStats,
  formatCurrency,
} from "@/utils/formatters";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import clsx from "clsx";

function StatCard({
  label,
  value,
  icon: Icon,
  iconColor,
  iconBg,
  trend,
  trendLabel,
  valueColor,
}: {
  label: string;
  value: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  trend?: number;
  trendLabel?: string;
  valueColor?: string;
}) {
  const positive = trend !== undefined && trend >= 0;

  return (
    <div className="card p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
          {label}
        </span>
        <div className={clsx("w-9 h-9 rounded-lg flex items-center justify-center", iconBg)}>
          <Icon size={18} className={iconColor} />
        </div>
      </div>
      <div>
        <p className={clsx("text-2xl font-bold tracking-tight", valueColor ?? "text-slate-900 dark:text-white")}>
          {value}
        </p>
        {trend !== undefined && trendLabel && (
          <div className="flex items-center gap-1 mt-1">
            {positive ? (
              <ArrowUpRight size={13} className="text-emerald-500" />
            ) : (
              <ArrowDownRight size={13} className="text-red-500" />
            )}
            <span
              className={clsx(
                "text-xs font-medium",
                positive ? "text-emerald-500" : "text-red-500"
              )}
            >
              {Math.abs(trend).toFixed(1)}%
            </span>
            <span className="text-xs text-slate-400">{trendLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SummaryCards() {
  const { transactions } = useFinanceStore();

  const totalBalance = getTotalBalance(transactions);
  const current = getCurrentMonthStats(transactions);
  const previous = getPreviousMonthStats(transactions);

  const incomeTrend =
    previous.income > 0
      ? ((current.income - previous.income) / previous.income) * 100
      : 0;
  const expenseTrend =
    previous.expenses > 0
      ? ((current.expenses - previous.expenses) / previous.expenses) * 100
      : 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Balance"
        value={formatCurrency(totalBalance)}
        icon={Wallet}
        iconColor="text-blue-600 dark:text-blue-400"
        iconBg="bg-blue-50 dark:bg-blue-900/30"
        valueColor={totalBalance >= 0 ? undefined : "text-red-600 dark:text-red-400"}
      />
      <StatCard
        label="Monthly Income"
        value={formatCurrency(current.income)}
        icon={TrendingUp}
        iconColor="text-emerald-600 dark:text-emerald-400"
        iconBg="bg-emerald-50 dark:bg-emerald-900/30"
        trend={incomeTrend}
        trendLabel="vs last month"
        valueColor="text-emerald-600 dark:text-emerald-400"
      />
      <StatCard
        label="Monthly Expenses"
        value={formatCurrency(current.expenses)}
        icon={TrendingDown}
        iconColor="text-red-500 dark:text-red-400"
        iconBg="bg-red-50 dark:bg-red-900/20"
        trend={-expenseTrend}
        trendLabel="vs last month"
        valueColor="text-red-500 dark:text-red-400"
      />
      <StatCard
        label="Savings Rate"
        value={`${current.savingsRate.toFixed(1)}%`}
        icon={PiggyBank}
        iconColor="text-violet-600 dark:text-violet-400"
        iconBg="bg-violet-50 dark:bg-violet-900/30"
        valueColor={
          current.savingsRate >= 20
            ? "text-emerald-600 dark:text-emerald-400"
            : current.savingsRate >= 10
            ? "text-amber-600 dark:text-amber-400"
            : "text-red-600 dark:text-red-400"
        }
      />
    </div>
  );
}
