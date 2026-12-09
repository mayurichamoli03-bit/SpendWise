import { useState } from 'react'
import SummaryCard from './SummaryCard'
import PageHeader from './PageHeader'
import TransactionList from './TransactionList'
import AddTransactionModal from './AddTransactionModal'
import {
  calculateDashboardSummary,
  formatCurrency,
} from '../utils/finance'

function Dashboard({
  darkMode,
  onToggleTheme,
  transactions = [],
  onAddTransaction,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const { totalBalance, monthlyIncome, monthlyExpenses } =
    calculateDashboardSummary(transactions)

  return (
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          title="Dashboard"
          subtitle="Track your income and expenses in one place."
          darkMode={darkMode}
          onToggleTheme={onToggleTheme}
          action={
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#26966F] px-3.5 py-2 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-[#1F7D5C]"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span>Add Transaction</span>
            </button>
          }
        />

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

        <section className="theme-transition mt-6 rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6 shadow-xs">
          <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
            Recent Transactions
          </h2>

          <TransactionList transactions={transactions} />
        </section>
      </div>

      {isModalOpen && (
        <AddTransactionModal
          onClose={() => setIsModalOpen(false)}
          onAddTransaction={onAddTransaction}
        />
      )}
    </main>
  )
}

export default Dashboard
