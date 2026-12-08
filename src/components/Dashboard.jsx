import SummaryCard from './SummaryCard'
import {
  calculateDashboardSummary,
  formatCurrency,
  formatTransactionDate,
  sortTransactionsNewestFirst,
} from '../utils/finance'

function Dashboard({ darkMode, onToggleTheme, transactions = [] }) {
  const { totalBalance, monthlyIncome, monthlyExpenses } =
    calculateDashboardSummary(transactions)

  const sortedTransactions = sortTransactionsNewestFirst(transactions)
  return (
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Dashboard Header */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#202938] dark:text-[#F3F4F6]">
              Dashboard
            </h1>
            <p className="mt-1 text-sm text-[#7B8493] dark:text-[#9CA3AF]">
              Track your income and expenses in one place.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <button
              type="button"
              onClick={onToggleTheme}
              className="theme-transition hidden md:inline-flex items-center gap-2 rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] px-3 py-2 text-xs font-medium text-[#202938] dark:text-[#F3F4F6] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937]"
            >
              {darkMode ? (
                <>
                  <svg className="h-4 w-4 text-[#FBBF24]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364-6.364l-1.414 1.414M7.05 16.95l-1.414 1.414m12.728 0l-1.414-1.414M7.05 7.05L5.636 5.636M12 8a4 4 0 100 8 4 4 0 000-8z" />
                  </svg>
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <svg className="h-4 w-4 text-[#7B8493]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            <div className="theme-transition flex items-center gap-3 rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] px-3.5 py-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#26966F]/15 text-sm font-semibold text-[#26966F]">
                M
              </div>
              <div>
                <p className="text-sm font-medium leading-tight text-[#202938] dark:text-[#F3F4F6]">
                  Mayuri
                </p>
                <p className="text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                  Personal Account
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Summary Cards */}
        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <SummaryCard
            title="Total Balance"
            amount={formatCurrency(totalBalance)}
            description="Available balance"
            variant="balance"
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

        {/* Monthly Overview Section */}
        <section className="theme-transition mt-6 rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6 shadow-xs">
          <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
            Monthly Overview
          </h2>

          <div className="mt-4 flex h-56 flex-col items-center justify-center rounded-md border border-dashed border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] p-4 text-center">
            <svg
              className="h-8 w-8 text-[#7B8493] dark:text-[#9CA3AF]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 19h16M7 15v-4m5 4V7m5 8v-6"
              />
            </svg>
            <p className="mt-2.5 text-sm text-[#7B8493] dark:text-[#9CA3AF]">
              Your monthly spending overview will appear here.
            </p>
          </div>
        </section>

        {/* Recent Transactions Section */}
        <section className="theme-transition mt-6 rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6 shadow-xs">
          <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
            Recent Transactions
          </h2>

          {sortedTransactions.length === 0 ? (
            <div className="mt-4 flex flex-col items-center justify-center rounded-md border border-dashed border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] px-4 py-10 text-center">
              <p className="text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                No transactions yet.
              </p>
              <p className="mt-1 text-sm text-[#7B8493] dark:text-[#9CA3AF]">
                Your transactions will appear here once you add them.
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-[#E8EBEF] dark:divide-[#26303F] rounded-md border border-[#E8EBEF] dark:border-[#26303F]">
              {sortedTransactions.map((transaction) => {
                const isIncome = transaction.type === 'income'
                const formattedAmount = formatCurrency(
                  Math.abs(Number(transaction.amount) || 0)
                )

                return (
                  <li
                    key={transaction.id}
                    className="theme-transition flex items-center justify-between gap-4 px-4 py-3.5 hover:bg-[#F7F8FA] dark:hover:bg-[#111720]"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                          {transaction.title}
                        </p>
                        <span
                          className={`rounded px-2 py-0.5 text-xs font-medium capitalize ${
                            isIncome
                              ? 'bg-[#26966F]/10 text-[#26966F] dark:text-[#34D399]'
                              : 'bg-red-500/10 text-red-600 dark:text-red-400'
                          }`}
                        >
                          {transaction.type}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                        {transaction.category} • {formatTransactionDate(transaction.date)}
                      </p>
                    </div>

                    <p
                      className={`shrink-0 text-sm font-semibold ${
                        isIncome
                          ? 'text-[#26966F] dark:text-[#34D399]'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {isIncome ? `+${formattedAmount}` : `-${formattedAmount}`}
                    </p>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}

export default Dashboard
