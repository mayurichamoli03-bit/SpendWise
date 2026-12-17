import { useEffect, useState } from 'react'

function getTodayDate() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function toDateInputValue(value) {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value.trim())) {
    return value.trim().slice(0, 10)
  }
  return getTodayDate()
}

function isValidDateString(value) {
  const trimmed = value.trim()
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return false
  }

  const [year, month, day] = trimmed.split('-').map(Number)
  const parsed = new Date(year, month - 1, day)
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  )
}

function AddTransactionModal({
  onClose,
  onAddTransaction,
  onUpdateTransaction,
  editingTransaction = null,
  categories = [],
}) {
  const isEditMode = Boolean(editingTransaction)

  const [title, setTitle] = useState(editingTransaction?.title ?? '')
  const [amount, setAmount] = useState(
    editingTransaction?.amount !== undefined && editingTransaction?.amount !== null
      ? String(editingTransaction.amount)
      : ''
  )
  const [type, setType] = useState(editingTransaction?.type ?? '')
  const [category, setCategory] = useState(editingTransaction?.category ?? '')
  const [date, setDate] = useState(
    editingTransaction?.date ? toDateInputValue(editingTransaction.date) : getTodayDate()
  )
  const [errors, setErrors] = useState({})

  const availableCategories = categories.filter((item) => item.type === type)

  const resetForm = () => {
    setTitle('')
    setAmount('')
    setType('')
    setCategory('')
    setDate(getTodayDate())
    setErrors({})
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!title.trim()) {
      newErrors.title = 'Transaction title cannot be empty.'
    }

    const trimmedAmount = amount.toString().trim()
    const parsedAmount = Number(trimmedAmount)
    const roundedAmount = Math.round(parsedAmount * 100) / 100
    if (!trimmedAmount) {
      newErrors.amount = 'Amount is required.'
    } else if (!Number.isFinite(parsedAmount) || roundedAmount <= 0) {
      newErrors.amount = 'Amount must be greater than zero.'
    }

    if (type !== 'income' && type !== 'expense') {
      newErrors.type = 'Please select a transaction type.'
    }

    if (
      !category.trim() ||
      !availableCategories.some((item) => item.name === category)
    ) {
      newErrors.category = 'Please select a category.'
    }

    if (!isValidDateString(date)) {
      newErrors.date = 'Please enter a valid date.'
    }

    return newErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validateForm()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const payload = {
      title: title.trim(),
      amount: Math.round(Number(amount) * 100) / 100,
      type,
      category,
      date,
    }

    if (isEditMode && onUpdateTransaction) {
      onUpdateTransaction({
        id: editingTransaction.id,
        ...payload,
      })
    } else if (onAddTransaction) {
      onAddTransaction(payload)
    }

    resetForm()
    onClose()
  }

  const getInputClass = (hasError) =>
    `theme-transition mt-1.5 w-full rounded-md border ${
      hasError
        ? 'border-red-500 dark:border-red-400'
        : 'border-[#E8EBEF] dark:border-[#26303F] focus:border-[#26966F]'
    } bg-[#FFFFFF] dark:bg-[#111720] px-3 py-2 text-sm text-[#202938] dark:text-[#F3F4F6] placeholder-[#7B8493] dark:placeholder-[#9CA3AF] focus:outline-none`

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose()
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="transaction-modal-heading"
    >
      <div className="theme-transition w-full max-w-md max-h-[90vh] overflow-y-auto rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6 shadow-md">
        <div className="flex items-center justify-between gap-4 border-b border-[#E8EBEF] dark:border-[#26303F] pb-4">
          <div>
            <h2
              id="transaction-modal-heading"
              className="text-lg font-semibold text-[#202938] dark:text-[#F3F4F6]"
            >
              {isEditMode ? 'Edit Transaction' : 'Add Transaction'}
            </h2>
            <p className="mt-0.5 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
              {isEditMode
                ? 'Update the selected transaction details.'
                : 'Record a new income or expense entry.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-md p-1.5 text-[#7B8493] dark:text-[#9CA3AF] transition-colors hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937] hover:text-[#202938] dark:hover:text-[#F3F4F6]"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="transaction-title"
              className="block text-sm font-medium text-[#202938] dark:text-[#F3F4F6]"
            >
              Transaction Title
            </label>
            <input
              id="transaction-title"
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value)
                clearFieldError('title')
              }}
              placeholder="e.g., Grocery Shopping"
              className={getInputClass(errors.title)}
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.title}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="transaction-amount"
              className="block text-sm font-medium text-[#202938] dark:text-[#F3F4F6]"
            >
              Amount (₹)
            </label>
            <input
              id="transaction-amount"
              type="number"
              step="0.01"
              min="0"
              value={amount}
              onChange={(event) => {
                setAmount(event.target.value)
                clearFieldError('amount')
              }}
              placeholder="e.g., 1500"
              className={getInputClass(errors.amount)}
            />
            {errors.amount && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.amount}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="transaction-type"
              className="block text-sm font-medium text-[#202938] dark:text-[#F3F4F6]"
            >
              Transaction Type
            </label>
            <select
              id="transaction-type"
              value={type}
              onChange={(event) => {
                const nextType = event.target.value
                setType(nextType)
                clearFieldError('type')
                const isStillValid = categories.some(
                  (item) => item.type === nextType && item.name === category
                )
                if (!isStillValid) {
                  setCategory('')
                }
              }}
              className={getInputClass(errors.type)}
            >
              <option value="">Select type</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            {errors.type && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.type}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="transaction-category"
              className="block text-sm font-medium text-[#202938] dark:text-[#F3F4F6]"
            >
              Category
            </label>
            <select
              id="transaction-category"
              value={category}
              disabled={!type}
              onChange={(event) => {
                setCategory(event.target.value)
                clearFieldError('category')
              }}
              className={`${getInputClass(errors.category)} ${
                !type ? 'cursor-not-allowed opacity-70' : ''
              }`}
            >
              <option value="">
                {type ? 'Select a category' : 'Select transaction type first'}
              </option>
              {availableCategories.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.category}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="transaction-date"
              className="block text-sm font-medium text-[#202938] dark:text-[#F3F4F6]"
            >
              Date
            </label>
            <input
              id="transaction-date"
              type="date"
              value={date}
              onChange={(event) => {
                setDate(event.target.value)
                clearFieldError('date')
              }}
              className={getInputClass(errors.date)}
            />
            {errors.date && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.date}
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-3 border-t border-[#E8EBEF] dark:border-[#26303F] pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="theme-transition w-full sm:w-auto cursor-pointer rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] px-4 py-2.5 text-sm font-medium text-[#202938] dark:text-[#F3F4F6] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto cursor-pointer rounded-md bg-[#26966F] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1F7D5C]"
            >
              {isEditMode ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddTransactionModal
