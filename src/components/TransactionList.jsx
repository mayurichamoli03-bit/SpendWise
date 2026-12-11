import {
  formatCurrency,
  formatTransactionDate,
  sortTransactionsNewestFirst,
} from '../utils/finance'

function TransactionList({
  transactions = [],
  emptyMessage = 'Your transactions will appear here once you add them.',
  onEditTransaction,
  onDeleteTransaction,
}) {
  const sortedTransactions = sortTransactionsNewestFirst(transactions)

  if (sortedTransactions.length === 0) {
    return (
      <div className="mt-4 flex flex-col items-center justify-center rounded-md border border-dashed border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] px-4 py-10 text-center">
        <p className="text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
          No transactions yet.
        </p>
        <p className="mt-1 text-sm text-[#7B8493] dark:text-[#9CA3AF]">
          {emptyMessage}
        </p>
      </div>
    )
  }

  return (
    <ul className="mt-4 divide-y divide-[#E8EBEF] dark:divide-[#26303F] rounded-md border border-[#E8EBEF] dark:border-[#26303F]">
      {sortedTransactions.map((transaction) => {
        const isIncome = transaction.type === 'income'
        const formattedAmount = formatCurrency(
          Math.abs(Number(transaction.amount) || 0)
        )

        return (
          <li
            key={transaction.id}
            className="theme-transition flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-[#F7F8FA] dark:hover:bg-[#111720]"
          >
            <div className="min-w-0 flex-1">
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

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <p
                className={`text-sm font-semibold tabular-nums ${
                  isIncome
                    ? 'text-[#26966F] dark:text-[#34D399]'
                    : 'text-red-600 dark:text-red-400'
                }`}
              >
                {isIncome ? `+${formattedAmount}` : `-${formattedAmount}`}
              </p>

              {(onEditTransaction || onDeleteTransaction) && (
                <div className="flex items-center gap-1">
                  {onEditTransaction && (
                    <button
                      type="button"
                      onClick={() => onEditTransaction(transaction)}
                      aria-label={`Edit ${transaction.title}`}
                      title="Edit transaction"
                      className="theme-transition cursor-pointer rounded-md border border-transparent p-1.5 text-[#7B8493] dark:text-[#9CA3AF] hover:border-[#E8EBEF] dark:hover:border-[#26303F] hover:bg-[#FFFFFF] dark:hover:bg-[#171E28] hover:text-[#202938] dark:hover:text-[#F3F4F6]"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                  )}
                  {onDeleteTransaction && (
                    <button
                      type="button"
                      onClick={() => onDeleteTransaction(transaction)}
                      aria-label={`Delete ${transaction.title}`}
                      title="Delete transaction"
                      className="theme-transition cursor-pointer rounded-md border border-transparent p-1.5 text-[#7B8493] dark:text-[#9CA3AF] hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  )}
                </div>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default TransactionList
