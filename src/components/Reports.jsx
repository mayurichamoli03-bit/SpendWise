import { useState } from 'react'
import PageHeader from './PageHeader'
import SummaryCard from './SummaryCard'
import MonthlyChart from './MonthlyChart'
import {
  REPORT_PERIOD_OPTIONS,
  buildMonthlyReportData,
  calculateCategoryBreakdown,
  calculateReportSummary,
  filterTransactionsByPeriod,
  formatCurrency,
  formatPercentage,
  generateFinancialInsights,
} from '../utils/finance'

function CategoryBreakdownCard({
  title,
  subtitle,
  breakdown,
  emptyMessage,
  barColorClass,
  accentTextClass,
}) {
  return (
    <section className="theme-transition rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
            {title}
          </h2>
          <p className="mt-0.5 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
            {subtitle}
          </p>
        </div>
        {breakdown.items.length > 0 && (
          <span className={`shrink-0 text-sm font-semibold tabular-nums ${accentTextClass}`}>
            {formatCurrency(breakdown.total)}
          </span>
        )}
      </div>

      {breakdown.items.length === 0 ? (
        <div className="mt-4 flex flex-col items-center justify-center rounded-md border border-dashed border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] px-4 py-8 text-center">
          <p className="text-sm text-[#7B8493] dark:text-[#9CA3AF]">
            {emptyMessage}
          </p>
        </div>
      ) : (
        <ul className="mt-4 space-y-3.5">
          {breakdown.items.map((item) => (
            <li key={item.category}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
                <span className="min-w-0 max-w-full truncate font-medium text-[#202938] dark:text-[#F3F4F6]">
                  {item.category}
                </span>
                <span className="shrink-0 tabular-nums text-[#202938] dark:text-[#F3F4F6]">
                  <span className="font-semibold">{formatCurrency(item.amount)}</span>
                  <span className="ml-2 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                    ({formatPercentage(item.percentage)})
                  </span>
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F7F8FA] dark:bg-[#111720]">
                <div
                  className={`h-full rounded-full ${barColorClass}`}
                  style={{ width: `${Math.min(Math.max(item.percentage, 0), 100)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function Reports({ darkMode, onToggleTheme, transactions = [] }) {
  const [selectedPeriod, setSelectedPeriod] = useState('this_month')

  const periodTransactions = filterTransactionsByPeriod(transactions, selectedPeriod)
  const summary = calculateReportSummary(periodTransactions)
  const monthlyData = buildMonthlyReportData(periodTransactions)
  const expenseBreakdown = calculateCategoryBreakdown(periodTransactions, 'expense')
  const incomeBreakdown = calculateCategoryBreakdown(periodTransactions, 'income')
  const insights = generateFinancialInsights(
    periodTransactions,
    summary,
    expenseBreakdown,
    monthlyData
  )

  const selectedPeriodLabel =
    REPORT_PERIOD_OPTIONS.find((option) => option.id === selectedPeriod)?.label ||
    'This Month'

  const incomeBarColor = darkMode ? '#34D399' : '#26966F'
  const expenseBarColor = darkMode ? '#F87171' : '#DC2626'

  return (
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader
          title="Financial Reports"
          subtitle="Understand your income, expenses, and spending patterns."
          darkMode={darkMode}
          onToggleTheme={onToggleTheme}
        />

        <section className="theme-transition rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
                Reporting Period
              </h2>
              <p className="mt-0.5 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                {periodTransactions.length}{' '}
                {periodTransactions.length === 1 ? 'transaction' : 'transactions'} in{' '}
                {selectedPeriodLabel}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 w-full sm:w-auto" role="group" aria-label="Select reporting period">
              {REPORT_PERIOD_OPTIONS.map((option) => {
                const isSelected = selectedPeriod === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedPeriod(option.id)}
                    aria-pressed={isSelected}
                    className={`theme-transition cursor-pointer rounded-md border px-3 py-2 text-xs font-medium ${
                      isSelected
                        ? 'border-[#26966F] bg-[#26966F] text-white'
                        : 'border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] text-[#7B8493] dark:text-[#9CA3AF] hover:border-[#26966F]/50 hover:text-[#202938] dark:hover:text-[#F3F4F6]'
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-5">
          <SummaryCard
            title="Total Income"
            amount={formatCurrency(summary.totalIncome)}
            description={`${selectedPeriodLabel} earnings`}
            variant="income"
          />
          <SummaryCard
            title="Total Expenses"
            amount={formatCurrency(summary.totalExpenses)}
            description={`${selectedPeriodLabel} spending`}
            variant="expense"
          />
          <SummaryCard
            title="Net Savings"
            amount={formatCurrency(summary.netSavings)}
            description="Total income minus expenses"
            variant={
              summary.netSavings > 0
                ? 'income'
                : summary.netSavings < 0
                  ? 'negative'
                  : 'balance'
            }
          />
          <SummaryCard
            title="Savings Rate"
            amount={formatPercentage(summary.savingsRate)}
            description={
              summary.hasIncome
                ? 'Percentage of income saved'
                : 'No income recorded in period'
            }
            variant={
              summary.savingsRate > 0
                ? 'income'
                : summary.savingsRate < 0
                  ? 'negative'
                  : 'balance'
            }
          />
        </section>

        <section className="theme-transition rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
                Monthly Income vs Expenses
              </h2>
              <p className="mt-0.5 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                Monthly comparison for {selectedPeriodLabel}
              </p>
            </div>

            {monthlyData.length > 0 && (
              <div className="flex items-center gap-4 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                <span className="flex items-center gap-1.5">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-xs"
                    style={{ backgroundColor: incomeBarColor }}
                  />
                  Income
                </span>
                <span className="flex items-center gap-1.5">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-xs"
                    style={{ backgroundColor: expenseBarColor }}
                  />
                  Expenses
                </span>
              </div>
            )}
          </div>

          {monthlyData.length === 0 ? (
            <div className="mt-4 flex h-56 flex-col items-center justify-center rounded-md border border-dashed border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] p-4 text-center">
              <p className="text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                No transaction data for {selectedPeriodLabel}.
              </p>
              <p className="mt-1 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                Add income or expense transactions to view your monthly chart.
              </p>
            </div>
          ) : (
            <div className="mt-4">
              <MonthlyChart data={monthlyData} darkMode={darkMode} heightClass="h-56 sm:h-72" />
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <CategoryBreakdownCard
            title="Expense Breakdown"
            subtitle={`Spending by category in ${selectedPeriodLabel}`}
            breakdown={expenseBreakdown}
            emptyMessage="No expenses recorded in this period."
            barColorClass="bg-red-600 dark:bg-red-400"
            accentTextClass="text-red-600 dark:text-red-400"
          />
          <CategoryBreakdownCard
            title="Income Breakdown"
            subtitle={`Earnings by category in ${selectedPeriodLabel}`}
            breakdown={incomeBreakdown}
            emptyMessage="No income recorded in this period."
            barColorClass="bg-[#26966F] dark:bg-[#34D399]"
            accentTextClass="text-[#26966F] dark:text-[#34D399]"
          />
        </section>

        <section className="theme-transition rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6">
          <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
            Financial Insights
          </h2>
          <p className="mt-0.5 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
            Key observations calculated from your recorded transactions.
          </p>

          {insights.length === 0 ? (
            <div className="mt-4 flex flex-col items-center justify-center rounded-md border border-dashed border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] px-4 py-6 text-center">
              <p className="text-sm text-[#7B8493] dark:text-[#9CA3AF]">
                No transactions available in {selectedPeriodLabel} to generate insights.
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-[#E8EBEF] dark:divide-[#26303F] rounded-md border border-[#E8EBEF] dark:border-[#26303F]">
              {insights.map((insight, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 px-4 py-3 text-sm text-[#202938] dark:text-[#F3F4F6]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#26966F] dark:bg-[#34D399]" />
                  <span>{insight}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}

export default Reports
