import AppLayout from "@/components/layout/AppLayout";
import TransactionFilters from "@/components/transactions/TransactionFilters";
import TransactionList from "@/components/transactions/TransactionList";

export default function TransactionsPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-5 max-w-7xl mx-auto">
        {/* Page header */}
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Transactions</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Browse, filter, and manage your transactions
          </p>
        </div>

        <TransactionFilters />
        <TransactionList />
      </div>
    </AppLayout>
  );
}
