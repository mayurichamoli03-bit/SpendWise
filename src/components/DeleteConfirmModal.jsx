import { useEffect } from 'react'
import { formatCurrency } from '../utils/finance'

function DeleteConfirmModal({ transaction, onCancel, onConfirm }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCancel()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onCancel])

  if (!transaction) {
    return null
  }

  const isIncome = transaction.type === 'income'
  const formattedAmount = formatCurrency(Math.abs(Number(transaction.amount) || 0))

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onCancel()
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-transaction-heading"
    >
      <div className="theme-transition w-full max-w-sm max-h-[90vh] overflow-y-auto rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6 shadow-md">
        <div>
          <h2
            id="delete-transaction-heading"
            className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]"
          >
            Delete Transaction
          </h2>
          <p className="mt-1 text-sm text-[#7B8493] dark:text-[#9CA3AF]">
            Are you sure you want to delete this transaction?
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] px-3.5 py-2.5">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
              {transaction.title || 'Untitled'}
            </p>
            <p className="text-xs text-[#7B8493] dark:text-[#9CA3AF]">
              {transaction.category || 'Other'}
            </p>
          </div>
          <span
            className={`shrink-0 text-sm font-semibold tabular-nums ${
              isIncome
                ? 'text-[#26966F] dark:text-[#34D399]'
                : 'text-red-600 dark:text-red-400'
            }`}
          >
            {isIncome ? `+${formattedAmount}` : `-${formattedAmount}`}
          </span>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="theme-transition w-full sm:w-auto cursor-pointer rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] px-4 py-2.5 text-sm font-medium text-[#202938] dark:text-[#F3F4F6] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(transaction.id)}
            className="w-full sm:w-auto cursor-pointer rounded-md bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteConfirmModal
