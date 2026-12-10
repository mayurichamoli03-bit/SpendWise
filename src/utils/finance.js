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

export function calculateTransactionsSummary(transactions = []) {
  const safeTransactions = Array.isArray(transactions) ? transactions : []
  const totalTransactions = safeTransactions.length
  const totalIncome = calculateTotalByType(safeTransactions, 'income')
  const totalExpenses = calculateTotalByType(safeTransactions, 'expense')

  return {
    totalTransactions,
    totalIncome,
    totalExpenses,
  }
}

/**
 * Format a numeric amount in Indian Rupee (INR) currency format.
 */
export function formatCurrency(amount) {
  const numericAmount = Number(amount)
  const normalizedAmount =
    Number.isFinite(numericAmount) && numericAmount !== 0 ? numericAmount : 0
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
  if (!dateValue) {
    return '—'
  }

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
  if (!Array.isArray(transactions)) {
    return []
  }

  return [...transactions].reverse().sort((a, b) => {
    const timeA = parseTransactionDate(a.date).getTime()
    const timeB = parseTransactionDate(b.date).getTime()
    const validA = !Number.isNaN(timeA)
    const validB = !Number.isNaN(timeB)

    if (validA && validB && timeB !== timeA) {
      return timeB - timeA
    }

    if (validA !== validB) {
      return validB ? 1 : -1
    }

    if (typeof a.id === 'number' && typeof b.id === 'number') {
      return b.id - a.id
    }

    return 0
  })
}
