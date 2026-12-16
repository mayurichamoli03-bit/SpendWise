import SummaryCard from './SummaryCard'
import PageHeader from './PageHeader'
import TransactionList from './TransactionList'
import AddTransactionButton from './AddTransactionButton'
import MonthlyChart from './MonthlyChart'
import {
  buildMonthlyReportData,
  calculateDashboardSummary,
  formatCurrency,
  sortTransactionsNewestFirst,
} from '../utils/finance'

function Dashboard({
  darkMode,
  onToggleTheme,
  transactions = [],
  onOpenAddModal,
  onEditTransaction,
  onDeleteTransaction,
  onViewAllTransactions,
}) {
  const { totalBalance, monthlyIncome, monthlyExpenses } =
    calculateDashboardSummary(transactions)

  const monthlyData = buildMonthlyReportData(transactions)
  const recentTransactions = sortTransactionsNewestFirst(transactions).slice(0, 5)
  const incomeLegendColor = darkMode ? '#34D399' : '#26966F'
  const expenseLegendColor = darkMode ? '#F87171' : '#DC2626'

  return (
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader
          title="Dashboard"
          subtitle="Track your income and expenses in one place."
          darkMode={darkMode}
          onToggleTheme={onToggleTheme}
          action={<AddTransactionButton onClick={onOpenAddModal} />}
        />

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <SummaryCard
            title="Total Balance"
            amount={formatCurrency(totalBalance)}
            description="Available balance"
            variant={totalBalance < 0 ? 'negative' : 'balance'}
          />
          <SummaryCard
            title="Total Income"
            amount={formatCurrency(monthlyIncome)}
            description="This month"
            variant="income"
          />
          <SummaryCard
            title="Total Expenses"
            amount={formatCurrency(monthlyExpenses)}
            description="This month"
            variant="expense"
          />
        </section>

        <section className="theme-transition rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
                Monthly Overview
              </h2>
              <p className="mt-0.5 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                Monthly income and expenses summary
              </p>
            </div>

            {monthlyData.length > 0 && (
              <div className="flex items-center gap-4 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                <span className="flex items-center gap-1.5">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-xs"
                    style={{ backgroundColor: incomeLegendColor }}
                  />
                  Income
                </span>
                <span className="flex items-center gap-1.5">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-xs"
                    style={{ backgroundColor: expenseLegendColor }}
                  />
                  Expenses
                </span>
              </div>
            )}
          </div>

          {monthlyData.length === 0 ? (
            <div className="mt-4 flex flex-col items-center justify-center rounded-md border border-dashed border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] px-4 py-8 text-center">
              <p className="text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                No monthly data yet.
              </p>
              <p className="mt-1 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                Your monthly income and expenses overview will appear here once you add transactions.
              </p>
            </div>
          ) : (
            <div className="mt-4">
              <MonthlyChart data={monthlyData} darkMode={darkMode} heightClass="h-56 sm:h-64" />
            </div>
          )}
        </section>

        <section className="theme-transition rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
              Recent Transactions
            </h2>
            {transactions.length > 5 && onViewAllTransactions && (
              <button
                type="button"
                onClick={onViewAllTransactions}
                className="cursor-pointer text-xs font-medium text-[#26966F] dark:text-[#34D399] hover:underline"
              >
                View all ({transactions.length})
              </button>
            )}
          </div>

          <TransactionList
            transactions={recentTransactions}
            onEditTransaction={onEditTransaction}
            onDeleteTransaction={onDeleteTransaction}
          />
        </section>
      </div>
    </main>
  )
}

export default Dashboard
