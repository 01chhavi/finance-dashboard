"use client";

import { useFinanceStore } from "@/store/useFinanceStore";
import { ALL_CATEGORIES } from "@/utils/formatters";
import { Search, SlidersHorizontal, X } from "lucide-react";

export default function TransactionFilters() {
  const { filters, setFilter, resetFilters } = useFinanceStore();

  const hasActiveFilters =
    filters.search ||
    filters.category !== "all" ||
    filters.type !== "all" ||
    filters.startDate ||
    filters.endDate;

  return (
    <div className="card p-4 flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <SlidersHorizontal size={14} className="text-slate-400" />
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
          Filters
        </span>
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="ml-auto flex items-center gap-1 text-xs text-slate-400 hover:text-red-500 transition-colors"
          >
            <X size={12} /> Clear
          </button>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search transactions..."
          value={filters.search}
          onChange={(e) => setFilter("search", e.target.value)}
          className="input pl-9"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {/* Type */}
        <select
          value={filters.type}
          onChange={(e) => setFilter("type", e.target.value as any)}
          className="input"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Category */}
        <select
          value={filters.category}
          onChange={(e) => setFilter("category", e.target.value as any)}
          className="input"
        >
          <option value="all">All Categories</option>
          {ALL_CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Start date */}
        <input
          type="date"
          value={filters.startDate}
          onChange={(e) => setFilter("startDate", e.target.value)}
          className="input"
        />

        {/* End date */}
        <input
          type="date"
          value={filters.endDate}
          onChange={(e) => setFilter("endDate", e.target.value)}
          className="input"
        />
      </div>

      {/* Sort */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-400 shrink-0">Sort by:</span>
        <div className="flex gap-1">
          {(["date", "amount", "category"] as const).map((s) => (
            <button
              key={s}
              onClick={() => {
                if (filters.sortBy === s) {
                  setFilter("sortOrder", filters.sortOrder === "asc" ? "desc" : "asc");
                } else {
                  setFilter("sortBy", s);
                  setFilter("sortOrder", "desc");
                }
              }}
              className={`px-2.5 py-1 rounded text-xs font-medium capitalize transition-colors ${
                filters.sortBy === s
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
              }`}
            >
              {s} {filters.sortBy === s ? (filters.sortOrder === "asc" ? "↑" : "↓") : ""}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
