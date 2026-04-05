import AppLayout from "@/components/layout/AppLayout";
import InsightCards from "@/components/insights/InsightCards";
import MonthlyComparisonChart from "@/components/insights/MonthlyComparisonChart";
import CategoryAnalysis from "@/components/insights/CategoryAnalysis";

export default function InsightsPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-6 max-w-7xl mx-auto">
        {/* Page header */}
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Insights</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Understand your spending patterns and financial health
          </p>
        </div>

        {/* Key insights */}
        <InsightCards />

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <MonthlyComparisonChart />
          <CategoryAnalysis />
        </div>
      </div>
    </AppLayout>
  );
}
