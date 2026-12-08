/**
 * Parse a transaction date into a local Date object.
 * Handles YYYY-MM-DD strings without UTC timezone shifting.
 */
export function parseTransactionDate(dateValue) {
  if (dateValue instanceof Date) {
    return dateValue
  }

  if (typeof dateValue === 'string') {
    const trimmed = dateValue.trim()
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      const [year, month, day] = trimmed.split('-').map(Number)
      return new Date(year, month - 1, day)
    }
  }

  return new Date(dateValue)
}

/**
 * Return true if the transaction date falls in the reference month and year.
 */
export function isCurrentMonth(dateValue, referenceDate = new Date()) {
  const transactionDate = parseTransactionDate(dateValue)
  if (Number.isNaN(transactionDate.getTime())) {
    return false
  }

  return (
    transactionDate.getMonth() === referenceDate.getMonth() &&
    transactionDate.getFullYear() === referenceDate.getFullYear()
  )
}

/**
 * Sum amounts for transactions matching a specific type ('income' or 'expense').
 */
export function calculateTotalByType(transactions, type) {
  return transactions
    .filter((transaction) => transaction.type === type)
    .reduce((total, transaction) => total + (Number(transaction.amount) || 0), 0)
}

/**
 * Calculate net balance (all transactions) and current-month income and expenses.
 */
export function calculateDashboardSummary(transactions, referenceDate = new Date()) {
  const currentMonthTransactions = transactions.filter((transaction) =>
    isCurrentMonth(transaction.date, referenceDate)
  )

  const monthlyIncome = calculateTotalByType(currentMonthTransactions, 'income')
  const monthlyExpenses = calculateTotalByType(currentMonthTransactions, 'expense')

  const allTimeIncome = calculateTotalByType(transactions, 'income')
  const allTimeExpenses = calculateTotalByType(transactions, 'expense')
  const totalBalance = allTimeIncome - allTimeExpenses

  return {
    totalBalance,
    monthlyIncome,
    monthlyExpenses,
  }
}

/**
 * Format a numeric amount in Indian Rupee (INR) currency format.
 */
export function formatCurrency(amount) {
  const normalizedAmount = amount === 0 ? 0 : amount
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(normalizedAmount)
}

/**
 * Format a transaction date cleanly for display (e.g., 8 Dec 2026).
 */
export function formatTransactionDate(dateValue) {
  const parsedDate = parseTransactionDate(dateValue)
  if (Number.isNaN(parsedDate.getTime())) {
    return String(dateValue)
  }

  return parsedDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

/**
 * Return a new array of transactions sorted with the newest transaction first.
 */
export function sortTransactionsNewestFirst(transactions) {
  return [...transactions].reverse().sort((a, b) => {
    const timeA = parseTransactionDate(a.date).getTime()
    const timeB = parseTransactionDate(b.date).getTime()

    if (!Number.isNaN(timeA) && !Number.isNaN(timeB) && timeB !== timeA) {
      return timeB - timeA
    }

    if (typeof a.id === 'number' && typeof b.id === 'number') {
      return b.id - a.id
    }

    return 0
  })
}
