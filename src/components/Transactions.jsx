import PageHeader from './PageHeader'
import SummaryCard from './SummaryCard'
import AddTransactionButton from './AddTransactionButton'
import {
  calculateTransactionsSummary,
  formatCurrency,
  formatTransactionDate,
  sortTransactionsNewestFirst,
} from '../utils/finance'

function Transactions({
  darkMode,
  onToggleTheme,
  transactions = [],
  onOpenAddModal,
  onEditTransaction,
  onDeleteTransaction,
}) {
  const { totalTransactions, totalIncome, totalExpenses } =
    calculateTransactionsSummary(transactions)

  const sortedTransactions = sortTransactionsNewestFirst(transactions)

  return (
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          title="Transactions"
          subtitle="View and manage your income and expenses."
          darkMode={darkMode}
          onToggleTheme={onToggleTheme}
          action={<AddTransactionButton onClick={onOpenAddModal} />}
        />

        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <SummaryCard
            title="Total Transactions"
            amount={totalTransactions}
            description="All recorded transactions"
            badge="Total"
          />
          <SummaryCard
            title="Total Income"
            amount={formatCurrency(totalIncome)}
            description="All recorded income"
            variant="income"
          />
          <SummaryCard
            title="Total Expenses"
            amount={formatCurrency(totalExpenses)}
            description="All recorded expenses"
            variant="expense"
          />
        </section>

        <section className="theme-transition mt-6 rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
              Transaction History
            </h2>
            <span className="text-xs font-medium text-[#7B8493] dark:text-[#9CA3AF]">
              {sortedTransactions.length}{' '}
              {sortedTransactions.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          {sortedTransactions.length === 0 ? (
            <div className="mt-4 flex flex-col items-center justify-center rounded-md border border-dashed border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] px-4 py-10 text-center">
              <p className="text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                No transactions found.
              </p>
              <p className="mt-1 text-sm text-[#7B8493] dark:text-[#9CA3AF]">
                Your transactions will appear here once you add them.
              </p>
            </div>
          ) : (
            <>
              <div className="mt-4 divide-y divide-[#E8EBEF] dark:divide-[#26303F] rounded-md border border-[#E8EBEF] dark:border-[#26303F] lg:hidden">
                {sortedTransactions.map((transaction) => {
                  const isIncome = transaction.type === 'income'
                  const typeLabel = isIncome ? 'Income' : 'Expense'
                  const formattedAmount = formatCurrency(
                    Math.abs(Number(transaction.amount) || 0)
                  )

                  return (
                    <div
                      key={transaction.id}
                      className="theme-transition p-4 hover:bg-[#F7F8FA] dark:hover:bg-[#111720]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="truncate text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                              {transaction.title || 'Untitled'}
                            </p>
                            <span
                              className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${
                                isIncome
                                  ? 'bg-[#26966F]/10 text-[#26966F] dark:text-[#34D399]'
                                  : 'bg-red-500/10 text-red-600 dark:text-red-400'
                              }`}
                            >
                              {typeLabel}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                            {transaction.category || 'Other'} •{' '}
                            {formatTransactionDate(transaction.date)}
                          </p>
                        </div>

                        <p
                          className={`shrink-0 text-sm font-semibold tabular-nums ${
                            isIncome
                              ? 'text-[#26966F] dark:text-[#34D399]'
                              : 'text-red-600 dark:text-red-400'
                          }`}
                        >
                          {isIncome ? `+${formattedAmount}` : `-${formattedAmount}`}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-end gap-2 border-t border-[#E8EBEF] dark:border-[#26303F] pt-3">
                        <button
                          type="button"
                          onClick={() => onEditTransaction(transaction)}
                          className="theme-transition inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] px-2.5 py-1.5 text-xs font-medium text-[#202938] dark:text-[#F3F4F6] hover:border-[#26966F]/50 hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937]"
                        >
                          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteTransaction(transaction)}
                          className="theme-transition inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] px-2.5 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:border-red-500/40 hover:bg-red-500/10"
                        >
                          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-4 hidden overflow-x-auto rounded-md border border-[#E8EBEF] dark:border-[#26303F] lg:block">
                <table className="w-full min-w-[620px] border-collapse text-left">
                  <thead className="border-b border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720]">
                    <tr>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#7B8493] dark:text-[#9CA3AF]">
                        Transaction Title
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#7B8493] dark:text-[#9CA3AF]">
                        Category
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#7B8493] dark:text-[#9CA3AF]">
                        Type
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#7B8493] dark:text-[#9CA3AF]">
                        Date
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#7B8493] dark:text-[#9CA3AF]">
                        Amount
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#7B8493] dark:text-[#9CA3AF]">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8EBEF] dark:divide-[#26303F]">
                    {sortedTransactions.map((transaction) => {
                      const isIncome = transaction.type === 'income'
                      const typeLabel = isIncome ? 'Income' : 'Expense'
                      const formattedAmount = formatCurrency(
                        Math.abs(Number(transaction.amount) || 0)
                      )

                      return (
                        <tr
                          key={transaction.id}
                          className="theme-transition hover:bg-[#F7F8FA] dark:hover:bg-[#111720]"
                        >
                          <td className="px-4 py-3.5 text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                            {transaction.title || 'Untitled'}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-sm text-[#7B8493] dark:text-[#9CA3AF]">
                            {transaction.category || 'Other'}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-sm">
                            <span
                              className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${
                                isIncome
                                  ? 'bg-[#26966F]/10 text-[#26966F] dark:text-[#34D399]'
                                  : 'bg-red-500/10 text-red-600 dark:text-red-400'
                              }`}
                            >
                              {typeLabel}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-sm text-[#7B8493] dark:text-[#9CA3AF]">
                            {formatTransactionDate(transaction.date)}
                          </td>
                          <td
                            className={`whitespace-nowrap px-4 py-3.5 text-right text-sm font-semibold tabular-nums ${
                              isIncome
                                ? 'text-[#26966F] dark:text-[#34D399]'
                                : 'text-red-600 dark:text-red-400'
                            }`}
                          >
                            {isIncome ? `+${formattedAmount}` : `-${formattedAmount}`}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-right text-sm">
                            <div className="inline-flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => onEditTransaction(transaction)}
                                aria-label={`Edit ${transaction.title || 'transaction'}`}
                                className="theme-transition inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] px-2.5 py-1.5 text-xs font-medium text-[#202938] dark:text-[#F3F4F6] hover:border-[#26966F]/50 hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937]"
                              >
                                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteTransaction(transaction)}
                                aria-label={`Delete ${transaction.title || 'transaction'}`}
                                className="theme-transition inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] px-2.5 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:border-red-500/40 hover:bg-red-500/10"
                              >
                                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                <span>Delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  )
}

export default Transactions
