import {
  formatCurrency,
  formatTransactionDate,
  sortTransactionsNewestFirst,
} from '../utils/finance'

function TransactionList({ transactions = [], emptyMessage = 'Your transactions will appear here once you add them.' }) {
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
  )
}

export default TransactionList
