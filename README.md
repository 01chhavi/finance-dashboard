# FinTrack — Financial Dashboard

A clean, responsive financial dashboard built as an interview assignment. Allows users to track income, expenses, spending patterns, and role-based UI interactions.

---

## Setup

```bash
cd finance-dashboard
npm install
npm run dev
# Open http://localhost:3000
```

**Requirements:** Node 18+

---

## Features

### Dashboard (`/`)
- **4 summary cards**: Total Balance, Monthly Income, Monthly Expenses, Savings Rate — each with trend indicators vs the previous month
- **Balance Trend Chart**: Area chart showing income, expenses, and running balance across 6 months
- **Spending Breakdown**: Donut chart showing top expense categories by share
- **Recent Transactions**: Last 5 transactions at a glance with a link to the full list

### Transactions (`/transactions`)
- Full transaction table (desktop) / card list (mobile)
- **Filters**: Live search, category dropdown, type (income/expense), date range
- **Sorting**: Toggle sort by date, amount, or category — click again to flip direction
- **Export**: Download filtered results as a CSV file
- **Admin only**: Add, edit, delete transactions via a modal form

### Insights (`/insights`)
- **6 insight cards**: Top spending category, expense trend vs last month, average monthly savings, best savings month, rent as % of expenses, total tracked expenses
- **Monthly Comparison Bar Chart**: Side-by-side income vs expenses per month
- **Category Analysis**: Ranked progress-bar breakdown of all expense categories

### Role-Based UI
A toggle in the header lets you switch between:
- **Viewer**: Read-only. No add/edit/delete buttons visible.
- **Admin**: Full access. Add button appears, edit/delete icons appear on each transaction row.

### Dark Mode
Toggle in the header. Preference is persisted to localStorage.

### Data Persistence
All transactions and the current role survive page refresh via Zustand + `localStorage` (persist middleware).

---

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | Next.js 14 (App Router) | Server components, file-based routing, great DX |
| Language | TypeScript | Type safety across the whole codebase |
| Styling | Tailwind CSS | Utility-first, easy dark mode via `dark:` variants |
| State | Zustand + persist | Simple, boilerplate-free, supports localStorage |
| Charts | Recharts | Declarative React charts, good customisation |
| Icons | Lucide React | Clean, consistent icon set |
| Date Utils | date-fns | Lightweight, tree-shakeable |

---

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Dashboard
│   ├── transactions/       # Transactions page
│   └── insights/           # Insights page
├── components/
│   ├── layout/             # Sidebar, Header, AppLayout wrapper
│   ├── dashboard/          # SummaryCards, BalanceTrendChart, SpendingBreakdownChart, RecentTransactions
│   ├── transactions/       # TransactionList, TransactionFilters, TransactionForm
│   └── insights/           # InsightCards, MonthlyComparisonChart, CategoryAnalysis
├── store/
│   └── useFinanceStore.ts  # Zustand store — single source of truth
├── types/
│   └── index.ts            # Transaction, Filters, Role, Category types
├── data/
│   └── mockData.ts         # 88 seed transactions across Oct 2025 – Mar 2026
└── utils/
    └── formatters.ts       # Currency/date formatting, filter logic, analytics helpers
```

---

## Assumptions Made

- "Current month" is March 2026 (matching the mock dataset end date)
- Roles are simulated frontend-only; there is no auth backend
- Data resets to seed data only if localStorage is cleared
- Mobile breakpoint uses a drawer-style nav instead of a persistent sidebar
