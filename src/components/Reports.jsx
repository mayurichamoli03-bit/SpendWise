import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import PageHeader from './PageHeader'
import SummaryCard from './SummaryCard'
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

function formatAxisCurrency(value) {
  const numericValue = Number(value) || 0
  if (Math.abs(numericValue) >= 100000) {
    return `₹${Number((numericValue / 100000).toFixed(1))}L`
  }
  if (Math.abs(numericValue) >= 1000) {
    return `₹${Number((numericValue / 1000).toFixed(1))}k`
  }
  return `₹${numericValue}`
}

function ChartTooltip({ active, payload, label, darkMode }) {
  if (!active || !payload || payload.length === 0) {
    return null
  }

  return (
    <div
      className={`rounded-md border px-3 py-2 text-xs shadow-md ${
        darkMode
          ? 'border-[#26303F] bg-[#171E28] text-[#F3F4F6]'
          : 'border-[#E8EBEF] bg-[#FFFFFF] text-[#202938]'
      }`}
    >
      <p className="font-semibold">{label}</p>
      <div className="mt-1.5 space-y-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-[#7B8493] dark:text-[#9CA3AF]">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-medium tabular-nums">
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function CategoryBreakdownCard({
  title,
  subtitle,
  breakdown,
  emptyMessage,
  barColorClass,
  accentTextClass,
}) {
  return (
    <section className="theme-transition rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6 shadow-xs">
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
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="truncate font-medium text-[#202938] dark:text-[#F3F4F6]">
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
  const expenseBarColor = darkMode ? '#F09A7E' : '#D97757'
  const axisTickColor = darkMode ? '#9CA3AF' : '#7B8493'
  const gridStrokeColor = darkMode ? '#26303F' : '#E8EBEF'

  return (
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          title="Financial Reports"
          subtitle="Understand your income, expenses, and spending patterns."
          darkMode={darkMode}
          onToggleTheme={onToggleTheme}
        />

        <section className="theme-transition mt-6 rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-4 sm:p-5 shadow-xs">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold text-[#202938] dark:text-[#F3F4F6]">
                Reporting Period
              </h2>
              <p className="mt-0.5 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                {periodTransactions.length}{' '}
                {periodTransactions.length === 1 ? 'transaction' : 'transactions'} in{' '}
                {selectedPeriodLabel}
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Select reporting period">
              {REPORT_PERIOD_OPTIONS.map((option) => {
                const isSelected = selectedPeriod === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedPeriod(option.id)}
                    aria-pressed={isSelected}
                    className={`theme-transition cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium ${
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

        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-5">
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
            badge={summary.netSavings < 0 ? 'Deficit' : 'Savings'}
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
            badge="Rate"
          />
        </section>

        <section className="theme-transition mt-6 rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6 shadow-xs">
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
            <div className="mt-4 flex h-60 flex-col items-center justify-center rounded-md border border-dashed border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] p-4 text-center">
              <p className="text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                No transaction data for {selectedPeriodLabel}.
              </p>
              <p className="mt-1 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                Add income or expense transactions to view your monthly chart.
              </p>
            </div>
          ) : (
            <div className="mt-4 h-72 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={monthlyData}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke={gridStrokeColor}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: axisTickColor, fontSize: 12 }}
                    axisLine={{ stroke: gridStrokeColor }}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={formatAxisCurrency}
                    tick={{ fill: axisTickColor, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    width={60}
                  />
                  <Tooltip
                    cursor={{
                      fill: darkMode ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)',
                    }}
                    content={<ChartTooltip darkMode={darkMode} />}
                  />
                  <Bar
                    dataKey="income"
                    name="Income"
                    fill={incomeBarColor}
                    radius={[4, 4, 0, 0]}
                    maxBarSize={44}
                    isAnimationActive={false}
                  />
                  <Bar
                    dataKey="expenses"
                    name="Expenses"
                    fill={expenseBarColor}
                    radius={[4, 4, 0, 0]}
                    maxBarSize={44}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <CategoryBreakdownCard
            title="Expense Breakdown"
            subtitle={`Spending by category in ${selectedPeriodLabel}`}
            breakdown={expenseBreakdown}
            emptyMessage="No expenses recorded in this period."
            barColorClass="bg-[#D97757] dark:bg-[#F09A7E]"
            accentTextClass="text-[#B4533C] dark:text-[#F09A7E]"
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

        <section className="theme-transition mt-6 rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6 shadow-xs">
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
            <ul className="mt-4 space-y-2.5">
              {insights.map((insight, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA]/70 dark:bg-[#111720] px-3.5 py-2.5 text-sm text-[#202938] dark:text-[#F3F4F6]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#26966F] dark:bg-[#34D399]" />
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
