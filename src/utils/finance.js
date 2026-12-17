/**
 * Parse a transaction date into a local Date object.
 * Handles YYYY-MM-DD strings without UTC timezone shifting.
 */
export function parseTransactionDate(dateValue) {
  if (!dateValue) {
    return new Date(NaN)
  }

  if (dateValue instanceof Date) {
    return dateValue
  }

  if (typeof dateValue === 'string') {
    const trimmed = dateValue.trim()
    if (!trimmed) {
      return new Date(NaN)
    }

    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      const [year, month, day] = trimmed.split('-').map(Number)
      const parsed = new Date(year, month - 1, day)
      if (
        parsed.getFullYear() !== year ||
        parsed.getMonth() !== month - 1 ||
        parsed.getDate() !== day
      ) {
        return new Date(NaN)
      }
      return parsed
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
  const total = transactions
    .filter((transaction) => transaction.type === type)
    .reduce((sum, transaction) => {
      const amount = Number(transaction.amount)
      return sum + (Number.isFinite(amount) ? amount : 0)
    }, 0)

  return Math.round(total * 100) / 100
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
  const totalBalance = Math.round((allTimeIncome - allTimeExpenses) * 100) / 100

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
  const roundedAmount = Math.round(numericAmount * 100) / 100
  const normalizedAmount =
    Number.isFinite(roundedAmount) && roundedAmount !== 0 ? roundedAmount : 0
  const hasDecimals = Math.abs(normalizedAmount % 1) > 0
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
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

  return [...transactions].sort((a, b) => {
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

export function isWithinDateFilter(dateValue, dateFilter, referenceDate = new Date()) {
  if (!dateFilter || dateFilter === 'all') {
    return true
  }

  const parsedDate = parseTransactionDate(dateValue)
  if (Number.isNaN(parsedDate.getTime())) {
    return false
  }

  const txDay = new Date(
    parsedDate.getFullYear(),
    parsedDate.getMonth(),
    parsedDate.getDate()
  )
  const refDay = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  )

  if (dateFilter === 'today') {
    return txDay.getTime() === refDay.getTime()
  }

  if (dateFilter === 'this_week') {
    const startOfWeek = new Date(refDay)
    startOfWeek.setDate(refDay.getDate() - refDay.getDay())
    const endOfWeek = new Date(startOfWeek)
    endOfWeek.setDate(startOfWeek.getDate() + 6)
    return txDay >= startOfWeek && txDay <= endOfWeek
  }

  if (dateFilter === 'this_month') {
    return (
      txDay.getMonth() === refDay.getMonth() &&
      txDay.getFullYear() === refDay.getFullYear()
    )
  }

  if (dateFilter === 'this_year') {
    return txDay.getFullYear() === refDay.getFullYear()
  }

  return true
}

export function filterTransactions(
  transactions = [],
  { type = 'all', category = 'all', date = 'all' } = {},
  referenceDate = new Date()
) {
  if (!Array.isArray(transactions)) {
    return []
  }

  return transactions.filter((transaction) => {
    if (type !== 'all' && transaction.type !== type) {
      return false
    }

    if (category !== 'all' && transaction.category !== category) {
      return false
    }

    if (!isWithinDateFilter(transaction.date, date, referenceDate)) {
      return false
    }

    return true
  })
}

export const REPORT_PERIOD_OPTIONS = [
  { id: 'this_month', label: 'This Month' },
  { id: 'last_month', label: 'Last Month' },
  { id: 'last_3_months', label: 'Last 3 Months' },
  { id: 'this_year', label: 'This Year' },
  { id: 'all_time', label: 'All Time' },
]

export function filterTransactionsByPeriod(
  transactions = [],
  period = 'this_month',
  referenceDate = new Date()
) {
  if (!Array.isArray(transactions)) {
    return []
  }

  if (period === 'all_time') {
    return [...transactions]
  }

  const refYear = referenceDate.getFullYear()
  const refMonth = referenceDate.getMonth()
  const refMonthIndex = refYear * 12 + refMonth

  return transactions.filter((transaction) => {
    const parsedDate = parseTransactionDate(transaction.date)
    if (Number.isNaN(parsedDate.getTime())) {
      return false
    }

    const txYear = parsedDate.getFullYear()
    const txMonth = parsedDate.getMonth()
    const txMonthIndex = txYear * 12 + txMonth

    if (period === 'this_month') {
      return txMonthIndex === refMonthIndex
    }

    if (period === 'last_month') {
      return txMonthIndex === refMonthIndex - 1
    }

    if (period === 'last_3_months') {
      return txMonthIndex >= refMonthIndex - 2 && txMonthIndex <= refMonthIndex
    }

    if (period === 'this_year') {
      return txYear === refYear
    }

    return true
  })
}

export function calculateReportSummary(transactions = []) {
  const safeTransactions = Array.isArray(transactions) ? transactions : []
  const totalIncome = calculateTotalByType(safeTransactions, 'income')
  const totalExpenses = calculateTotalByType(safeTransactions, 'expense')
  const netSavings = Math.round((totalIncome - totalExpenses) * 100) / 100
  const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0

  return {
    totalIncome,
    totalExpenses,
    netSavings,
    savingsRate,
    hasIncome: totalIncome > 0,
  }
}

export function formatPercentage(value) {
  const numericValue = Number(value)
  if (!Number.isFinite(numericValue) || numericValue === 0) {
    return '0%'
  }

  const rounded = Number(numericValue.toFixed(2))
  return `${Object.is(rounded, -0) ? 0 : rounded}%`
}

export function buildMonthlyReportData(transactions = []) {
  if (!Array.isArray(transactions) || transactions.length === 0) {
    return []
  }

  const monthlyMap = new Map()

  transactions.forEach((transaction) => {
    const parsedDate = parseTransactionDate(transaction.date)
    if (Number.isNaN(parsedDate.getTime())) {
      return
    }

    const year = parsedDate.getFullYear()
    const month = parsedDate.getMonth()
    const key = `${year}-${String(month + 1).padStart(2, '0')}`

    if (!monthlyMap.has(key)) {
      const monthLabel = new Date(year, month, 1).toLocaleDateString('en-IN', {
        month: 'short',
        year: 'numeric',
      })

      monthlyMap.set(key, {
        key,
        month: monthLabel,
        sortIndex: year * 12 + month,
        income: 0,
        expenses: 0,
      })
    }

    const entry = monthlyMap.get(key)
    const rawAmount = Number(transaction.amount)
    const amount = Number.isFinite(rawAmount) && rawAmount > 0 ? rawAmount : 0

    if (transaction.type === 'income') {
      entry.income = Math.round((entry.income + amount) * 100) / 100
    } else if (transaction.type === 'expense') {
      entry.expenses = Math.round((entry.expenses + amount) * 100) / 100
    }
  })

  return Array.from(monthlyMap.values()).sort((a, b) => a.sortIndex - b.sortIndex)
}

export function calculateCategoryBreakdown(transactions = [], type = 'expense') {
  if (!Array.isArray(transactions)) {
    return { total: 0, items: [] }
  }

  const categoryTotals = new Map()

  transactions.forEach((transaction) => {
    if (transaction.type !== type) {
      return
    }

    const amount = Number(transaction.amount)
    if (!Number.isFinite(amount) || amount <= 0) {
      return
    }

    const categoryName = transaction.category || 'Other'
    const nextCategoryTotal =
      Math.round(((categoryTotals.get(categoryName) || 0) + amount) * 100) / 100
    categoryTotals.set(categoryName, nextCategoryTotal)
  })

  const total =
    Math.round(
      Array.from(categoryTotals.values()).reduce((sum, value) => sum + value, 0) * 100
    ) / 100

  const items = Array.from(categoryTotals.entries())
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: total > 0 ? (amount / total) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount)

  return { total, items }
}

export function generateFinancialInsights(
  transactions = [],
  summary,
  expenseBreakdown,
  monthlyData = []
) {
  if (!Array.isArray(transactions) || transactions.length === 0) {
    return []
  }

  const insights = []
  const { totalIncome, totalExpenses, netSavings, savingsRate, hasIncome } = summary

  if (hasIncome && totalExpenses > 0) {
    if (netSavings > 0) {
      insights.push(
        `You saved ${formatCurrency(netSavings)} (${formatPercentage(savingsRate)} of your income), keeping expenses below your earnings.`
      )
    } else if (netSavings < 0) {
      insights.push(
        `Your expenses exceeded your income by ${formatCurrency(Math.abs(netSavings))} in this period.`
      )
    } else {
      insights.push(
        `Your total income and total expenses were equal at ${formatCurrency(totalIncome)} in this period.`
      )
    }
  } else if (hasIncome && totalExpenses === 0) {
    insights.push(
      `You recorded ${formatCurrency(totalIncome)} in income with no expenses in this period.`
    )
  } else if (!hasIncome && totalExpenses > 0) {
    insights.push(
      `You recorded ${formatCurrency(totalExpenses)} in expenses with no income recorded in this period.`
    )
  }

  if (expenseBreakdown?.items?.length > 0) {
    const highestAmount = expenseBreakdown.items[0].amount
    const topCategories = expenseBreakdown.items.filter(
      (item) => item.amount === highestAmount
    )

    if (topCategories.length === 1) {
      const top = topCategories[0]
      insights.push(
        `${top.category} is your highest expense category at ${formatCurrency(top.amount)} (${formatPercentage(top.percentage)} of total expenses).`
      )
    } else {
      const names = topCategories.map((item) => item.category).join(' and ')
      insights.push(
        `${names} are tied as your highest expense categories at ${formatCurrency(highestAmount)} each (${formatPercentage(topCategories[0].percentage)} of expenses each).`
      )
    }
  }

  const monthsWithExpenses = monthlyData.filter((item) => item.expenses > 0)
  if (monthsWithExpenses.length >= 2) {
    const highestExpenseValue = Math.max(
      ...monthsWithExpenses.map((item) => item.expenses)
    )
    const peakMonths = monthsWithExpenses.filter(
      (item) => item.expenses === highestExpenseValue
    )

    if (peakMonths.length === 1) {
      insights.push(
        `${peakMonths[0].month} had the highest spending at ${formatCurrency(highestExpenseValue)}.`
      )
    } else {
      const monthNames = peakMonths.map((item) => item.month).join(' and ')
      insights.push(
        `${monthNames} tied for the highest spending at ${formatCurrency(highestExpenseValue)} each.`
      )
    }
  }

  return insights.slice(0, 4)
}
